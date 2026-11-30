import { SCENE_CARD, SCENE_CARD_HERO } from "@/components/content/surface";
import { cn } from "@/lib/utils";

import g from "./glass.module.css";
import { HexDot } from "./marks";
import type { QueueSceneData } from "./QueueScene";
import styles from "./SegmentStills.module.css";

/** The frame of every glass hero: the scene card with the film's ground inside it. */
function Frame({ alt, className, children }: { alt: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn(SCENE_CARD, SCENE_CARD_HERO, "@container rounded-[10px]")}>
      <div role="img" aria-label={alt} className={cn(g.stage, styles.stage, className)}>
        <div className={g.ground} />
        <div className={styles.world}>{children}</div>
        <div className={g.vignette} />
      </div>
    </div>
  );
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
