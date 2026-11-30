import { SCENE_CARD, SCENE_CARD_HERO } from "@/components/content/surface";
import { cn } from "@/lib/utils";

import g from "./glass.module.css";
import { HexDot } from "./marks";
import type { FlowGlassData } from "./FlowGlassScene";
import type { QueueSceneData } from "./QueueScene";
import type { RoutingGlassData } from "./RoutingGlassScene";
import styles from "./SegmentStills.module.css";

/**
 * The frame of a still. In a hero it is the scene card with the film's ground inside it. `bare` is
 * for a figure at the full content width: the glass sits straight on the page ground, with no box.
 */
function Frame({ alt, bare, children }: { alt: string; bare?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("@container", !bare && cn(SCENE_CARD, SCENE_CARD_HERO, "rounded-[10px]"))}>
      <div role="img" aria-label={alt} className={cn(g.stage, styles.stage, bare && styles.bare)}>
        {!bare && <div className={g.ground} />}
        <div className={styles.world}>{children}</div>
        {!bare && <div className={g.vignette} />}
      </div>
    </div>
  );
}

/** A thin line with a point at each end: one piece of glass passing to the next. */
function Pass() {
  return <span aria-hidden className={styles.link} />;
}

/**
 * The work queue of a claims administrator, in glass: each open claim with its
 * line, its status and the time left to its service level. A still picture.
 */
export function QueueGlassScene({ data }: { data: QueueSceneData }) {
  return (
    <Frame alt={data.alt}>
      <div className={cn(g.gloss, styles.panel)}>
        <p className={styles.title}>{data.title}</p>
        <p className={styles.sub}>{data.subtitle}</p>
        <div className={styles.rows}>
          <p className={cn(styles.row, styles.head, g.lab)}>
            <span>{data.columns.claim}</span>
            <span>{data.columns.status}</span>
            <span className={styles.sla}>{data.columns.sla}</span>
          </p>
          {data.rows.map((row) => (
            <p key={row.reference} className={styles.row}>
              <span>
                <span className={styles.ref}>{row.reference}</span>
                <span className={styles.kind}>{row.kind}</span>
              </span>
              <span className={cn(styles.status, styles[row.status])}>{row.label}</span>
              <span className={styles.sla}>{row.sla}</span>
            </p>
          ))}
        </div>
        <p className={styles.foot}>
          <span>{data.totalLabel}</span>
          <span>{data.showingLabel}</span>
        </p>
      </div>
    </Frame>
  );
}

export type ExchangeGlassData = {
  alt: string;
  /** The claims platform's side: what it sends. */
  platform: string;
  sent: string;
  fields: { label: string; value: string }[];
  /** The words on the two passes between the sides. */
  out: string;
  back: string;
  /** True Aim's side: what comes back. */
  engine: string;
  returned: string;
  rows: { label: string; value: string }[];
};

/**
 * A claims platform and True Aim, in glass: the platform sends the claim, and
 * the recommendation, its clause, the amount and the record come back. A still
 * picture; the brand symbol marks True Aim's side.
 */
export function ExchangeGlassScene({ data }: { data: ExchangeGlassData }) {
  const side = (label: string, title: string, rows: { label: string; value: string }[], mark?: boolean) => (
    <div className={cn(g.gloss, styles.panel)}>
      <p className={cn(g.lab, mark && styles.mark)}>
        {mark && <HexDot />}
        {label}
      </p>
      <p className={styles.title}>{title}</p>
      <div className={styles.pairs}>
        {rows.map((row) => (
          <p key={row.label} className={styles.pair}>
            <span>{row.label}</span>
            <span>{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
  return (
    <Frame alt={data.alt}>
      <div className={styles.exchange}>
        {side(data.platform, data.sent, data.fields)}
        <div className={styles.passes}>
          <p className={cn(g.lab, styles.pass)}>{data.out}</p>
          <p className={cn(g.lab, styles.pass, styles.back)}>{data.back}</p>
        </div>
        {side(data.engine, data.returned, data.rows, true)}
      </div>
    </Frame>
  );
}

/**
 * Routing by mandate, as a still in fine glass: the claim on the left, and the rule table of the
 * mandates on the right, each desk with the condition that sends a claim to it. No icons, no pills;
 * the first rule is marked as the one in force.
 */
export function MandateGlassScene({ data }: { data: RoutingGlassData }) {
  return (
    <Frame alt={data.alt} bare>
      <div className={styles.mandate}>
        <div className={cn(g.gloss, styles.panel, styles.tile)}>
          <p className={cn(g.lab, styles.mark)}>
            <HexDot />
            True Aim
          </p>
          <p className={styles.title}>{data.claimLabel}</p>
        </div>
        <Pass />
        <div className={cn(g.gloss, styles.panel)}>
          <p className={g.lab}>{data.rulesLabel}</p>
          <div className={styles.entries}>
            {data.items.map((item, index) => (
              <p key={item.id} className={cn(styles.entry, index === 0 && styles.on)}>
                <span>{item.desk}</span>
                <span>{item.when}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/**
 * One claim record between its channels and its parties, as a still in fine glass: where the claim
 * arrives, the record it becomes, and what each party sees from it. Words and hairlines only.
 */
export function PartiesGlassScene({ data }: { data: FlowGlassData }) {
  return (
    <Frame alt={data.alt} bare>
      <div className={styles.parties}>
        <div className={cn(g.gloss, styles.panel)}>
          <p className={g.lab}>{data.channelsLabel}</p>
          <div className={styles.entries}>
            {data.channels.map((channel) => (
              <p key={channel} className={styles.entry}>
                <span>{channel}</span>
              </p>
            ))}
          </div>
        </div>
        <Pass />
        <div className={cn(g.gloss, styles.panel, styles.record)}>
          <p className={cn(g.lab, styles.mark)}>
            <HexDot />
            {data.record.status}
          </p>
          <p className={styles.title}>{data.record.title}</p>
          <div className={styles.pairs}>
            {data.record.fields.map((field) => (
              <p key={field.label} className={styles.pair}>
                <span>{field.label}</span>
                <span>{field.value}</span>
              </p>
            ))}
          </div>
        </div>
        <Pass />
        <div className={cn(g.gloss, styles.panel)}>
          <p className={g.lab}>{data.partiesLabel}</p>
          <div className={styles.entries}>
            {data.parties.map((party) => (
              <p key={party.name} className={styles.entry}>
                <span>{party.name}</span>
                <span>{party.text}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}
