import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { app } from "@azure/functions";

let registration;
const stripHeaders = (response) => { const { headers, ...rest } = response; return rest; };
const originalHttp = app.http;
app.http = (name, options) => { registration = { name, ...options }; };
const { resetLimits } = await import("../src/functions/contact.js");
app.http = originalHttp;

beforeEach(() => resetLimits());

const ENV_KEYS = ["GOOGLE_SCRIPT_URL", "HUBSPOT_PORTAL_ID", "HUBSPOT_FORM_GUID"];
function restoreAfter(t) {
  const originalFetch = globalThis.fetch;
  const saved = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));
  t.after(() => {
    globalThis.fetch = originalFetch;
    for (const key of ENV_KEYS) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  });
}

// A submission exactly as ContactForm.tsx sends it: the form values, the
// first-touch fields, the page fields and the two spam checks.
const lead = {
  firstName: "Ada", lastName: "Lovelace", email: "ada@example.com", company: "Insurer AG",
  jobTitle: "Head of Claims", country: "Switzerland", interest: "claims_decisioning",
  heard_about: "ai_assistant", claimsVolume: "", message: "", consent: true,
  landing_page: "https://trueaim.ai/en/technology/", referrer: "https://chatgpt.com/",
  utm_source: "linkedin", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "",
  page_locale: "en", page_uri: "https://trueaim.ai/en/contact/", page_name: "Contact | True Aim",
  hutk: "0123456789abcdef0123456789abcdef", website: "", elapsed_ms: 12_000,
};

// What Static Web Apps appends to x-forwarded-for: the caller, then its proxy,
// which is the same for every caller.
const via = (caller) => `${caller}, 192.0.2.250:${40_000 + Math.floor(Math.random() * 20_000)}`;
const SWA = (n = 1) => via(`203.0.113.${n}:5${String(n).padStart(4, "0")}`);
const post = (body, forwarded = SWA(), context = { error() {}, log() {} }) =>
  registration.handler(new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": forwarded },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }), context);

test("contact keeps its route and answers when nothing is configured", async (t) => {
  restoreAfter(t);
  assert.equal(registration.route, "contact");
  assert.deepEqual(registration.methods, ["POST"]);
  assert.equal(registration.authLevel, "anonymous");
  for (const key of ENV_KEYS) delete process.env[key];
  assert.deepEqual(stripHeaders(await post(lead)), {
    status: 500, jsonBody: { error: "Form submission is not configured" },
  });
});

test("contact sends a normal form submission to the sheet", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://example.invalid/test";
  let sent;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, process.env.GOOGLE_SCRIPT_URL);
    assert.equal(options.method, "POST");
    assert.equal(options.redirect, "follow");
    sent = JSON.parse(options.body);
    return new Response('{"result":"success"}');
  };
  assert.deepEqual(stripHeaders(await post(lead)), { status: 200, jsonBody: { success: true } });
  assert.equal(sent.email, "ada@example.com");
  assert.equal(sent.interest, "claims_decisioning");
  assert.equal(sent.consent, true);
  assert.equal(sent.lead_source, "ai_assistant");
  assert.equal("website" in sent, false, "spam checks stay out of the sheet");
  assert.equal("elapsed_ms" in sent, false);
  assert.equal("claimsVolume" in sent, false, "empty optional fields are left out");

  globalThis.fetch = async () => new Response("<html>Success</html>");
  assert.deepEqual(stripHeaders(await post(lead, SWA(2))), { status: 200, jsonBody: { success: true } });
  globalThis.fetch = async () => new Response('{"message":"Rejected"}');
  assert.deepEqual(stripHeaders(await post(lead, SWA(3))), { status: 500, jsonBody: { error: "Rejected" } });
  globalThis.fetch = async () => new Response("Bad gateway", { status: 502 });
  assert.deepEqual(stripHeaders(await post(lead, SWA(4))), {
    status: 500, jsonBody: { error: "Failed to submit form. Please try again." },
  });
});

test("contact rejects a submission that does not match the form and sends it nowhere", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  process.env.HUBSPOT_PORTAL_ID = "123";
  process.env.HUBSPOT_FORM_GUID = "form-guid";
  let sent = 0;
  globalThis.fetch = async () => { sent++; return new Response('{"result":"success"}'); };
  const logs = [];
  const context = { error() {}, log: (message) => logs.push(String(message)) };
  const without = (key) => { const copy = { ...lead }; delete copy[key]; return copy; };

  const cases = {
    "missing firstName": without("firstName"),
    "missing lastName": without("lastName"),
    "missing email": without("email"),
    "missing company": without("company"),
    "missing jobTitle": without("jobTitle"),
    "missing country": without("country"),
    "missing interest": without("interest"),
    "missing consent": without("consent"),
    "blank required field": { ...lead, company: "   " },
    "consent not true": { ...lead, consent: "true" },
    "object as message": { ...lead, message: { text: "hi" } },
    "array as name": { ...lead, firstName: ["Ada"] },
    "number as email": { ...lead, email: 42 },
    "number as optional field": { ...lead, utm_source: 7 },
    "invalid email": { ...lead, email: "not-an-email" },
    "email without domain dot": { ...lead, email: "ada@example" },
    "line break in email": { ...lead, email: "ada@example.com\nBcc: other@example.com" },
    "carriage return in name": { ...lead, lastName: "Lovelace\rX" },
    "line break in company": { ...lead, company: "Insurer\nAG" },
    "line break in tracking field": { ...lead, page_name: "Contact\nTrue Aim" },
    "unknown interest": { ...lead, interest: "anything" },
    "unknown heard_about": { ...lead, heard_about: "anything" },
    "unknown locale": { ...lead, page_locale: "xx" },
    "oversized name": { ...lead, firstName: "a".repeat(201) },
    "oversized email": { ...lead, email: `${"a".repeat(250)}@example.com` },
    "oversized message": { ...lead, message: "x".repeat(10_001) },
    "control character in message": { ...lead, message: "hello\u0000" },
  };
  let n = 0;
  for (const [name, body] of Object.entries(cases)) {
    // A fresh client each time, so only validation decides the answer.
    const response = await post(body, SWA(++n), context);
    assert.deepEqual(stripHeaders(response), {
      status: 400, jsonBody: { error: "Failed to submit form. Please try again." },
    }, name);
  }
  assert.equal(sent, 0, "no rejected submission reaches a destination");
  assert.ok(logs.every((line) => !line.includes("ada@example.com")), "no personal data in logs");

  // Within the limits the form itself allows, a lead still goes through.
  const longest = {
    ...lead, firstName: "a".repeat(200), message: `${"x".repeat(9_990)}\nThanks\tA.`, email: "  ada@example.com ",
  };
  assert.equal((await post(longest, SWA(99), context)).status, 200);
  assert.equal(sent, 2);
});

test("contact sends only the form's fields on", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  let sent;
  globalThis.fetch = async (url, options) => { sent = JSON.parse(options.body); return new Response('{"result":"success"}'); };
  assert.equal((await post({ ...lead, extra: "x", name: "Test" })).status, 200);
  assert.equal("extra" in sent, false);
  assert.equal("name" in sent, false);
});

test("contact neutralises values a sheet would read as a formula, for the sheet only", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  process.env.HUBSPOT_PORTAL_ID = "123";
  process.env.HUBSPOT_FORM_GUID = "form-guid";
  const calls = {};
  globalThis.fetch = async (url, options) => {
    const target = String(url).includes("hsforms") ? "hubspot" : "sheet";
    calls[target] = JSON.parse(options.body);
    return new Response(target === "sheet" ? '{"result":"success"}' : "{}");
  };
  const risky = {
    ...lead, firstName: "=1+1", lastName: "+Lovelace", company: "-Insurer", jobTitle: "@Head",
    claimsVolume: "-5", message: "=HYPERLINK(\"x\")", email: "ada@example.com",
  };
  assert.equal((await post(risky)).status, 200);
  assert.equal(calls.sheet.firstName, "'=1+1");
  assert.equal(calls.sheet.lastName, "'+Lovelace");
  assert.equal(calls.sheet.company, "'-Insurer");
  assert.equal(calls.sheet.jobTitle, "'@Head");
  assert.equal(calls.sheet.claimsVolume, "'-5");
  assert.equal(calls.sheet.message, "'=HYPERLINK(\"x\")");
  assert.equal(calls.sheet.email, "ada@example.com", "a safe value is unchanged");
  assert.equal(calls.sheet.consent, true);
  const fields = Object.fromEntries(calls.hubspot.fields.map((field) => [field.name, field.value]));
  assert.equal(fields.firstname, "=1+1", "HubSpot gets the value as typed");
  assert.equal(fields.message, "=HYPERLINK(\"x\")");
});

test("contact keys the rate limit on the address Static Web Apps adds", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  globalThis.fetch = async () => new Response('{"result":"success"}');
  // The client chooses every entry but the last two; the platform appends
  // those as ip:port, and the port changes with each connection.
  const spam = { ...lead, website: "filled" };
  for (let i = 0; i < 5; i++) {
    assert.equal((await post(spam, `198.51.100.${i}, ${via(`203.0.113.7:${40_000 + i}`)}`)).status, 200);
  }
  assert.deepEqual(stripHeaders(await post(spam, `198.51.100.99, ${via("203.0.113.7:49999")}`)), {
    status: 429, jsonBody: { error: "Too many requests. Please try again later." },
  });
  assert.equal((await post(spam, `198.51.100.99, ${via("203.0.113.8:40000")}`)).status, 200, "another client behind the same proxy is not limited");
  for (let i = 0; i < 5; i++) assert.equal((await post(spam, via(`[2001:db8::1]:${40_000 + i}`))).status, 200);
  assert.equal((await post(spam, via("[2001:db8::1]:41000"))).status, 429, "IPv6 with a port");
  for (let i = 0; i < 5; i++) assert.equal((await post(spam, via("2001:db8::2"))).status, 200);
  assert.equal((await post(spam, via("2001:db8::2"))).status, 429, "bare IPv6");
});

test("contact logs the caller's address, not the proxy or a forged header", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  const logged = async (headers) => {
    resetLimits();
    let line;
    await registration.handler(new Request("http://localhost/api/contact", { method: "POST", headers, body: "[]" }), {
      error() {}, log: (message) => { line = String(message); },
    });
    return JSON.parse(line.slice(REQUEST_LINE.length)).clientAddress;
  };
  const real = via("203.0.113.7:50000");
  // Each value as it arrived on staging when a caller forged the header.
  for (const forwarded of [
    real, `192.0.2.1, ${real}`, `192.0.2.1, 192.0.2.2:1234, ${real}`, `192.0.2.1,192.0.2.2, ${real}`,
    `192.0.2.1, ,, ${real}`, `[2001:db8::1]:5, ${real}`,
  ]) assert.equal(await logged({ "x-forwarded-for": forwarded }), "203.0.113.7", forwarded);
  // The platform passes these on as the caller sent them, so none may count.
  const forged = Object.fromEntries(
    ["x-azure-clientip", "x-azure-socketip", "x-client-ip", "x-real-ip", "client-ip", "true-client-ip"].map((name) => [name, "192.0.2.9"]),
  );
  assert.equal(await logged({ ...forged, "x-forwarded-for": real }), "203.0.113.7");
  assert.equal(await logged(forged), "unknown");
  assert.equal(await logged({ "x-forwarded-for": "203.0.113.7:50000" }), "203.0.113.7", "no proxy entry");
});

test("contact caps the leads it sends on, per client and in total", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  let sent = 0;
  globalThis.fetch = async () => { sent++; return new Response('{"result":"success"}'); };
  const clock = t.mock.timers;
  clock.enable({ apis: ["Date"], now: 1_000_000 });
  const minute = () => clock.tick(61_000);

  for (let i = 0; i < 3; i++) { assert.equal((await post(lead, SWA(1))).status, 200); minute(); }
  assert.equal((await post(lead, SWA(1))).status, 429, "a fourth lead in an hour from one client");
  assert.equal(sent, 3);

  // 20 leads an hour in total from this instance, however many clients.
  for (let n = 2; sent < 20; n++) assert.equal((await post(lead, SWA(n))).status, 200);
  assert.equal((await post(lead, SWA(200))).status, 429);
  assert.equal(sent, 20);
  clock.tick(60 * 60_000);
  assert.equal((await post(lead, SWA(201))).status, 200, "the window moves on");
});

test("contact sends leads to HubSpot and the sheet and succeeds when either accepts", async (t) => {
  restoreAfter(t);
  const errors = [];
  const context = { error: (message) => errors.push(String(message)), log() {} };
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  process.env.HUBSPOT_PORTAL_ID = "123";
  process.env.HUBSPOT_FORM_GUID = "form-guid";
  const calls = {};
  const route = (handlers) => async (url, options) => {
    const target = String(url).startsWith("https://api-eu1.hsforms.com/") ? "hubspot" : "sheet";
    calls[target] = { url: String(url), body: JSON.parse(options.body) };
    return handlers[target]();
  };
  let n = 0;
  const submit = (body = lead) => post(body, SWA(++n), context);

  globalThis.fetch = route({
    hubspot: () => new Response('{"inlineMessage":"Thanks"}'),
    sheet: () => new Response('{"result":"success"}'),
  });
  assert.deepEqual(stripHeaders(await submit()), { status: 200, jsonBody: { success: true } });
  assert.equal(calls.hubspot.url, "https://api-eu1.hsforms.com/submissions/v3/integration/submit/123/form-guid");
  const fields = Object.fromEntries(calls.hubspot.body.fields.map((field) => [field.name, field.value]));
  assert.equal(fields.email, "ada@example.com");
  assert.equal(fields.jobtitle, "Head of Claims");
  assert.equal(fields.interest, "claims_decisioning");
  assert.equal(fields.heard_about, "ai_assistant");
  assert.equal(fields.first_referrer, "https://chatgpt.com/");
  assert.equal(fields.utm_source, "linkedin");
  assert.equal("message" in fields, false, "empty values are left out");
  assert.equal("utm_medium" in fields, false);
  assert.ok(calls.hubspot.body.fields.every((field) => field.objectTypeId === "0-1"));
  assert.deepEqual(calls.hubspot.body.context, {
    hutk: "0123456789abcdef0123456789abcdef", pageUri: "https://trueaim.ai/en/contact/", pageName: "Contact | True Aim",
  });
  assert.equal(calls.sheet.body.lead_source, "ai_assistant");
  assert.equal(calls.sheet.body.email, "ada@example.com");

  globalThis.fetch = route({
    hubspot: () => new Response('{"status":"error","errors":[{"errorType":"FIELD_NOT_IN_FORM_DEFINITION","message":"ada@example.com"}]}', { status: 400 }),
    sheet: () => new Response('{"result":"success"}'),
  });
  assert.equal((await submit()).status, 200);
  assert.ok(errors.some((message) => message.includes("HubSpot 400 FIELD_NOT_IN_FORM_DEFINITION")));
  assert.ok(errors.every((message) => !message.includes("ada@example.com")), "no personal data in logs");

  globalThis.fetch = route({
    hubspot: () => new Response('{"inlineMessage":"Thanks"}'),
    sheet: () => { throw new Error("network"); },
  });
  assert.equal((await submit()).status, 200);

  globalThis.fetch = route({
    hubspot: () => new Response("{}", { status: 500 }),
    sheet: () => new Response("Bad gateway", { status: 502 }),
  });
  assert.deepEqual(stripHeaders(await submit()), {
    status: 500, jsonBody: { error: "Failed to submit form. Please try again." },
  });

  globalThis.fetch = route({ hubspot: () => new Response("{}"), sheet: () => new Response('{"result":"success"}') });
  await submit({ ...lead, hutk: "not-a-token" });
  assert.equal("hutk" in calls.hubspot.body.context, false);

  delete process.env.GOOGLE_SCRIPT_URL;
  calls.sheet = undefined;
  assert.equal((await submit()).status, 200);
  assert.equal(calls.sheet, undefined);

  assert.equal((await submit("{not json")).status, 400);
  assert.equal((await submit("[1,2]")).status, 400);
});

test("contact bounds each destination and sends the whole message to HubSpot", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  process.env.HUBSPOT_PORTAL_ID = "123";
  process.env.HUBSPOT_FORM_GUID = "form-guid";
  const errors = [];
  const context = { error: (message) => errors.push(String(message)), log() {} };
  const message = "x".repeat(5000);

  const signals = [];
  let hubspotBody;
  globalThis.fetch = async (url, options) => {
    signals.push(options.signal);
    if (String(url).includes("hsforms")) {
      hubspotBody = JSON.parse(options.body);
      // A stalled HubSpot call ends when its timeout signal aborts it.
      throw new DOMException("The operation was aborted due to timeout", "TimeoutError");
    }
    return new Response('{"result":"success"}');
  };
  assert.deepEqual(stripHeaders(await post({ ...lead, message }, SWA(), context)), { status: 200, jsonBody: { success: true } });
  assert.equal(signals.length, 2);
  assert.ok(signals.every((signal) => signal instanceof AbortSignal), "every destination has a timeout signal");
  assert.ok(errors.some((line) => line.includes("HubSpot") && line.includes("timeout")));
  const sentMessage = hubspotBody.fields.find((field) => field.name === "message").value;
  assert.equal(sentMessage.length, 5000);
});

test("contact drops bot submissions silently and sends them nowhere", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  let sent = 0;
  globalThis.fetch = async () => { sent++; return new Response('{"result":"success"}'); };
  const logs = [];
  const context = { error() {}, log: (message) => logs.push(String(message)) };
  const { website, elapsed_ms, ...form } = lead;

  let n = 0;
  for (const [name, extra] of [
    ["honeypot", { website: "https://spam.example", elapsed_ms: 9000 }],
    ["too-fast", { website: "", elapsed_ms: 400 }],
    ["no-timer", { website: "" }],
    ["no-honeypot", { elapsed_ms: 9000 }],
    ["text-timer", { website: "", elapsed_ms: "9000" }],
  ]) {
    assert.deepEqual(stripHeaders(await post({ ...form, ...extra }, SWA(++n), context)), {
      status: 200, jsonBody: { success: true },
    }, name);
  }
  assert.equal(sent, 0, "no bot submission reaches a destination");
  assert.equal(logs.filter((line) => line.startsWith("Contact form submission dropped: ")).length, 5);
  assert.ok(logs.every((line) => !line.includes("ada@example.com")), "no personal data in logs");

  assert.equal((await post({ ...form, website: "", elapsed_ms: 3000 }, SWA(++n), context)).status, 200);
  assert.equal(sent, 1);
});

const REQUEST_LINE = "Contact request ";
const requestLines = (lines) => lines.filter((line) => line.startsWith(REQUEST_LINE));

test("contact logs one line per request, with nothing from the form", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  process.env.HUBSPOT_PORTAL_ID = "123";
  process.env.HUBSPOT_FORM_GUID = "form-guid";
  const accept = async () => new Response('{"result":"success"}');
  // Both destinations refuse the lead and echo what it holds.
  const refuse = async (url, options) => new Response(
    JSON.stringify({ message: options.body, errors: [{ errorType: "INVALID", message: options.body }] }), { status: 400 },
  );
  // Every text value is unique, so a leak of any field shows.
  const marked = Object.fromEntries(Object.entries(lead).map(([key, value]) =>
    [key, typeof value === "string" ? `leak-${key}` : value]));
  const valid = {
    ...marked, email: "leak-email@example.com", interest: "claims_decisioning", heard_about: "ai_assistant",
    page_locale: "en", website: "",
  };
  const userAgent = "Mozilla/5.0 (Test)";

  const cases = [
    ["accepted", valid, accept, 200],
    ["refused by both destinations", valid, refuse, 500],
    ["honeypot", { ...valid, website: "leak-website" }, accept, 200],
    ["invalid email", { ...valid, email: "leak-email" }, accept, 400],
    ["unknown interest", { ...valid, interest: "leak-interest" }, accept, 400],
    ["not JSON", "leak-raw-body", accept, 400],
    ["not an object", '["leak-array"]', accept, 400],
  ];
  let n = 0;
  for (const [name, body, fetchStub, status] of cases) {
    globalThis.fetch = fetchStub;
    const lines = [];
    const write = (...args) => lines.push(args.map(String).join(" "));
    const response = await registration.handler(new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-forwarded-for": `198.51.100.1, ${SWA(++n)}`, "user-agent": userAgent },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }), { log: write, error: write });
    assert.equal(response.status, status, name);
    assert.equal(requestLines(lines).length, 1, name);
    assert.deepEqual(JSON.parse(requestLines(lines)[0].slice(REQUEST_LINE.length)), {
      status, method: "POST", clientAddress: `203.0.113.${n}`, userAgent,
    }, name);
    assert.ok(!/leak|claims_decisioning|ai_assistant/.test(lines.join("\n")), `${name}: no form value in any log line`);
  }
});

test("contact logs a request over the limit and one that fails unexpectedly", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  const lines = [];
  const context = { error() {}, log: (line) => lines.push(String(line)) };
  for (let i = 0; i < 5; i++) await post("[]", SWA(1), context);
  lines.length = 0;
  assert.equal((await post("[]", SWA(1), context)).status, 429);
  assert.equal(requestLines(lines).length, 1);
  assert.match(lines[0], /"status":429/);

  lines.length = 0;
  const broken = { log: context.log, error() { throw new Error("broken"); } };
  delete process.env.GOOGLE_SCRIPT_URL;
  await assert.rejects(post(lead, SWA(2), broken), /broken/);
  assert.equal(requestLines(lines).length, 1);
  assert.match(lines[0], /"status":500/);
});

test("contact keeps the logged line whole whatever the headers hold", async (t) => {
  restoreAfter(t);
  process.env.GOOGLE_SCRIPT_URL = "https://sheet.invalid/exec";
  const lines = [];
  // A plain object, because Request itself refuses a line break in a header.
  const send = (headers) => registration.handler({
    method: "POST", headers: { get: (name) => headers[name] ?? null }, json: async () => [],
  }, { error() {}, log: (line) => lines.push(String(line)) });
  const last = () => JSON.parse(lines.at(-1).slice(REQUEST_LINE.length));

  await send({
    "x-forwarded-for": "203.0.113.1:50000",
    "user-agent": 'a\r\nContact request {"status":200}\u2028b\u2029c\u0085d\u0000e\u001b[31mf\u202eg"',
  });
  assert.equal(lines.length, 1);
  assert.ok(!/[\p{C}\p{Zl}\p{Zp}]/u.test(lines[0]), "no line break or control character");
  assert.equal(last().status, 400, "the caller cannot forge a field");

  await send({ "x-forwarded-for": "9".repeat(5_000), "user-agent": "x".repeat(50_000) });
  assert.equal(last().userAgent.length, 300);
  assert.equal(last().clientAddress.length, 64);

  await send({});
  assert.deepEqual(last(), { status: 400, method: "POST", clientAddress: "unknown", userAgent: "" });
  assert.equal(lines.length, 3);
});
