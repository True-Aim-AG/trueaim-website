import { app } from "@azure/functions";
import * as generated from "../generated-config.js";

// Sliding-window counters, per function instance (see AGENTS.md). Each
// limit counts events per key inside its window.
function windowLimiter(limit, windowMs) {
  const seen = new Map();
  return {
    reset: () => seen.clear(),
    // Records an event for key and says whether it was over the limit.
    hit(key, now = Date.now()) {
      const recent = (seen.get(key) || []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        seen.set(key, recent);
        return true;
      }
      recent.push(now);
      seen.set(key, recent);
      if (seen.size > 10_000) {
        for (const [k, times] of seen) if (!times.some((t) => now - t < windowMs)) seen.delete(k);
      }
      return false;
    },
  };
}

// Requests of any kind, per client.
const requestLimiter = windowLimiter(5, 60_000);
// Leads sent on to HubSpot and the sheet, per client and in total. A person
// sends one or two; the cap keeps a script from filling the mailbox.
const clientSendLimiter = windowLimiter(3, 60 * 60_000);
const totalSendLimiter = windowLimiter(20, 60 * 60_000);

// Tests start each case with empty counters.
export function resetLimits() {
  for (const limiter of [requestLimiter, clientSendLimiter, totalSendLimiter]) limiter.reset();
}

// Static Web Apps appends two entries to x-forwarded-for, each as ip:port: the
// caller's address, then the address of its own proxy. Everything before them
// comes from the caller and can be anything, so the client key is the second
// entry from the right, without its port. Measured on staging on 1 Jan 2027;
// other address headers (x-azure-clientip, x-client-ip, x-real-ip) arrive as
// the caller sent them, and client-ip holds the proxy. A single entry means
// the platform added no proxy entry, so that entry is used.
function clientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const entries = forwarded.split(",").map((entry) => entry.trim());
  const caller = entries.at(-2) ?? entries[0];
  if (!caller) return "unknown";
  const bracketed = caller.match(/^\[([^\]]+)\]/);
  if (bracketed) return bracketed[1];
  // One colon means ipv4:port; more is a bare IPv6 address.
  return caller.split(":").length === 2 ? caller.split(":")[0] : caller;
}

// Global headers from staticwebapp.config.json do not apply to API responses,
// so the function sets the same security headers itself.
const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cache-Control": "no-store",
};

function json(jsonBody, { status = 200 } = {}) {
  return { status, jsonBody, headers: securityHeaders };
}

const GENERIC_ERROR = "Failed to submit form. Please try again.";
const TOO_MANY = "Too many requests. Please try again later.";

// A person needs longer than this to fill in the form; a bot posts at once.
const MIN_FILL_MS = 3_000;

// Returns why a submission looks automated, or "" when it looks human. The
// form sends `website`, a field people never see, and `elapsed_ms`, the time
// since the form appeared. A request without `elapsed_ms` did not come from
// the form.
function spamReason(body) {
  if (body.website !== "") return "honeypot";
  const elapsed = body.elapsed_ms;
  if (typeof elapsed !== "number" || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return "fill time";
  return "";
}

// The fields the form sends, as ContactForm.tsx and first-touch.ts build
// them. Any other key is dropped before a destination sees the lead.
// [key, required, max length, allowed values]
const INTERESTS = ["claims_decisioning", "invoice_benchmarking", "damage_reporting", "otus", "other"];
const HEARD_ABOUT = ["ai_assistant", "search_engine", "linkedin", "referral", "industry_event", "other"];
const LOCALES = ["en", "de", "fr", "it"];
const SINGLE_LINE_FIELDS = [
  ["firstName", true, 200],
  ["lastName", true, 200],
  ["email", true, 254],
  ["company", true, 200],
  ["jobTitle", true, 200],
  ["country", true, 200],
  ["interest", true, 50, INTERESTS],
  ["heard_about", false, 50, HEARD_ABOUT],
  ["claimsVolume", false, 200],
  ["landing_page", false, 2000],
  ["referrer", false, 2000],
  ["utm_source", false, 200],
  ["utm_medium", false, 200],
  ["utm_campaign", false, 200],
  ["utm_term", false, 200],
  ["utm_content", false, 200],
  ["page_locale", false, 5, LOCALES],
  ["page_uri", false, 2000],
  ["page_name", false, 300],
  ["hutk", false, 100],
];
const MESSAGE_MAX = 10_000;

// No control characters at all in a single-line field; a message may hold
// line breaks and tabs.
const CONTROL = /[\u0000-\u001f\u007f\u2028\u2029]/;
const MESSAGE_CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
const EMAIL = /^[^\s@"<>()[\]\\,;:]+@[^\s@"<>()[\]\\,;:]+\.[a-z0-9-]{2,}$/i;

/**
 * Checks a submission against the form. Returns { lead } with the fields to
 * send on, or { reason } naming the first field that failed. Optional fields may be missing or empty; required
 * fields are non-empty strings. Every value keeps its trimmed form.
 */
function validateLead(body) {
  const lead = {};
  for (const [key, required, max, allowed] of SINGLE_LINE_FIELDS) {
    const value = body[key];
    if (value === undefined || value === null || value === "") {
      if (required) return { reason: `missing ${key}` };
      continue;
    }
    if (typeof value !== "string") return { reason: `type ${key}` };
    const trimmed = value.trim();
    if (!trimmed) {
      if (required) return { reason: `missing ${key}` };
      continue;
    }
    if (trimmed.length > max) return { reason: `length ${key}` };
    if (CONTROL.test(trimmed)) return { reason: `control ${key}` };
    if (allowed && !allowed.includes(trimmed)) return { reason: `value ${key}` };
    lead[key] = trimmed;
  }
  if (!EMAIL.test(lead.email)) return { reason: "email" };
  if (body.message !== undefined && body.message !== null && body.message !== "") {
    if (typeof body.message !== "string") return { reason: "type message" };
    const message = body.message.trim();
    if (message.length > MESSAGE_MAX) return { reason: "length message" };
    if (MESSAGE_CONTROL.test(message)) return { reason: "control message" };
    if (message) lead.message = message;
  }
  if (body.consent !== true) return { reason: "consent" };
  lead.consent = true;
  return { lead };
}

// A sheet reads a cell that starts with one of these as a formula. A leading
// apostrophe makes it text. Only the sheet copy is changed.
function sheetSafe(lead) {
  const safe = {};
  for (const [key, value] of Object.entries(lead)) {
    safe[key] = typeof value === "string" && /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  }
  return safe;
}

// Each destination gets this long, well inside the 45 s Static Web Apps API
// limit, so a stalled one becomes a logged failure and the other still
// decides the answer.
const SINK_TIMEOUT_MS = 10_000;

// The HubSpot portal is EU-hosted (its tracking script is js-eu1), so forms
// are submitted to the EU host of the unauthenticated Forms API v3.
const HUBSPOT_SUBMIT_URL = "https://api-eu1.hsforms.com/submissions/v3/integration/submit";

// HubSpot contact property (internal name) <- form payload key, with an
// optional length limit (default 2,000). Every property must exist in the
// portal and be a field (hidden is fine) on the HubSpot form, or HubSpot
// rejects the submission.
const HUBSPOT_FIELDS = [
  ["firstname", "firstName"],
  ["lastname", "lastName"],
  ["email", "email"],
  ["company", "company"],
  ["jobtitle", "jobTitle"],
  ["country", "country"],
  ["message", "message", 65_536],
  ["interest", "interest"],
  ["claims_volume", "claimsVolume"],
  ["heard_about", "heard_about"],
  ["landing_page", "landing_page"],
  ["first_referrer", "referrer"],
  ["utm_source", "utm_source"],
  ["utm_medium", "utm_medium"],
  ["utm_campaign", "utm_campaign"],
  ["utm_term", "utm_term"],
  ["utm_content", "utm_content"],
];

function text(value, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function hubspotPayload(body) {
  const fields = HUBSPOT_FIELDS.map(([name, key, max]) => ({ objectTypeId: "0-1", name, value: text(body[key], max) })).filter(
    (field) => field.value !== "",
  );
  const context = {};
  if (/^[a-f0-9]{32}$/i.test(text(body.hutk))) context.hutk = text(body.hutk);
  if (text(body.page_uri)) context.pageUri = text(body.page_uri);
  if (text(body.page_name)) context.pageName = text(body.page_name);
  return { fields, context };
}

async function submitToHubSpot(body, { portalId, formGuid }) {
  const url = `${HUBSPOT_SUBMIT_URL}/${encodeURIComponent(portalId)}/${encodeURIComponent(formGuid)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(hubspotPayload(body)),
    signal: AbortSignal.timeout(SINK_TIMEOUT_MS),
  });
  if (response.ok) return { ok: true };
  // Log the error types only; HubSpot's messages can echo submitted values.
  const result = await response.json().catch(() => null);
  const types = (result?.errors || []).map((error) => error.errorType).filter(Boolean);
  return { ok: false, reason: `HubSpot ${response.status}${types.length ? ` ${types.join(",")}` : ""}` };
}

async function submitToSheet(body, scriptUrl) {
  // lead_source is the name the form used before heard_about, kept for a
  // sheet script that reads it. The archived copy of the script appends
  // neither, so heard_about and the first-visit fields reach the sheet only
  // once the live Apps Script appends them.
  const response = await fetch(scriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...sheetSafe(body), lead_source: body.heard_about }),
    redirect: "follow",
    signal: AbortSignal.timeout(SINK_TIMEOUT_MS),
  });

  // Google Apps Script returns a redirect, then the final response
  const responseText = await response.text();
  let result;
  try {
    result = JSON.parse(responseText);
  } catch {
    // If we can't parse the response but got a 200, treat as success
    // Google Apps Script sometimes returns HTML on redirect
    if (response.ok) return { ok: true };
    return { ok: false, reason: `Sheet ${response.status}` };
  }
  if (result.result === "success") return { ok: true };
  return { ok: false, reason: "Sheet rejected", message: result.message || "Submission failed" };
}

/**
 * Sends a lead to HubSpot (Forms API) and to the Google Apps Script sheet,
 * which also emails the team. Both run while HubSpot is being proven; the
 * lead counts as received when at least one accepts it, so a HubSpot
 * mapping error in launch week does not lose the contact. Either sink is
 * skipped while its configuration is empty.
 */
async function contact(request, context) {
  const client = clientKey(request);
  if (requestLimiter.hit(client)) return json({ error: TOO_MANY }, { status: 429 });

  // The deploy workflow writes generated-config.js from GitHub repository
  // variables; an application setting, if ever set, takes precedence.
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL || generated.scriptUrl || "";
  const hubspot = {
    portalId: process.env.HUBSPOT_PORTAL_ID || generated.hubspotPortalId || "",
    formGuid: process.env.HUBSPOT_FORM_GUID || generated.hubspotFormGuid || "",
  };
  const hubspotConfigured = Boolean(hubspot.portalId && hubspot.formGuid);

  if (!scriptUrl && !hubspotConfigured) {
    context.error("Neither GOOGLE_SCRIPT_URL nor the HubSpot portal and form are configured");
    return json(
      { error: "Form submission is not configured" },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: GENERIC_ERROR }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: GENERIC_ERROR }, { status: 400 });
  }

  // Answer a bot as if the lead went through, so it learns nothing, and
  // send it nowhere.
  const spam = spamReason(body);
  if (spam) {
    context.log?.(`Contact form submission dropped: ${spam}`);
    return json({ success: true });
  }

  const { lead, reason } = validateLead(body);
  if (!lead) {
    context.log?.(`Contact form submission rejected: ${reason}`);
    return json({ error: GENERIC_ERROR }, { status: 400 });
  }

  if (clientSendLimiter.hit(client) || totalSendLimiter.hit("all")) {
    context.log?.("Contact form submission refused: send limit");
    return json({ error: TOO_MANY }, { status: 429 });
  }

  const sinks = [];
  if (hubspotConfigured) sinks.push(["HubSpot", submitToHubSpot(lead, hubspot)]);
  if (scriptUrl) sinks.push(["Sheet", submitToSheet(lead, scriptUrl)]);
  const results = await Promise.all(
    sinks.map(([name, pending]) => pending.catch((error) => ({ ok: false, reason: `${name} ${error?.message || "error"}` }))),
  );

  for (const result of results) {
    if (!result.ok) context.error(`Contact form sink failed: ${result.reason}`);
  }
  if (results.some((result) => result.ok)) {
    return json({ success: true });
  }
  const rejected = results.find((result) => result.message);
  return json({ error: rejected?.message || GENERIC_ERROR }, { status: 500 });
}

// A header value for the request log: one line, cut to a fixed length. The
// caller chooses the user agent, so every control, format and line separator
// character becomes a space.
function logValue(value, max) {
  return (value || "").slice(0, max).replace(/[\p{C}\p{Zl}\p{Zp}]/gu, " ").trim();
}

/**
 * Answers the request and logs one line about it: status, method, the
 * caller's address, and the user agent. The privacy notice
 * (section 2) lists what this log contains and says that it contains nothing
 * from the form, so never add a value from the body here.
 */
async function loggedContact(request, context) {
  let status = 500;
  try {
    const response = await contact(request, context);
    status = response.status;
    return response;
  } finally {
    const entry = {
      status,
      method: logValue(request.method, 10),
      clientAddress: logValue(clientKey(request), 64),
      userAgent: logValue(request.headers.get("user-agent"), 300),
    };
    context.log?.(`Contact request ${JSON.stringify(entry)}`);
  }
}

app.http("contact", {
  route: "contact",
  methods: ["POST"],
  authLevel: "anonymous",
  handler: loggedContact,
});
