import type { CSSProperties } from "react";

import { SCENE_CARD, SCENE_CARD_HERO } from "@/components/content/surface";
import { cn } from "@/lib/utils";

import type { FlowGlassData } from "./FlowGlassScene";
import g from "./glass.module.css";
import type { QueueSceneData } from "./QueueScene";
import type { RoutingGlassData } from "./RoutingGlassScene";
import styles from "./SegmentStills.module.css";

/** The blue of the links, as the coverage scene draws its own: thin, round-ended, half transparent. */
const LINK = { fill: "none", stroke: "#5151DB", strokeWidth: 2, strokeLinecap: "round" } as const;

export const at = (x: number, y: number, w: number, h?: number) => ({ "--x": x, "--y": y, "--w": w, "--h": h }) as CSSProperties;

/** A link from one point to another: level out of the first card, level into the next, a point at its end. */
export function Link({ from, to, strong }: { from: [number, number]; to: [number, number]; strong?: boolean }) {
  const mid = (from[0] + to[0]) / 2;
  return (
    <g opacity={strong ? 0.75 : 0.32}>
      <path {...LINK} d={`M${from[0]} ${from[1]} C${mid} ${from[1]} ${mid} ${to[1]} ${to[0]} ${to[1]}`} />
      <circle cx={to[0]} cy={to[1]} r={5.5} fill="#5151DB" />
    </g>
  );
}

/**
 * The frame every glass picture shares with the coverage hero: the scene card, the film's ground,
 * and a world of `ww` by `wh` units that scales as one picture.
 */
export function Stage({
  alt,
  ww,
  wh,
  bare,
  links,
  children,
}: {
  alt: string;
  ww: number;
  wh: number;
  /** A figure in a section: the cards stand straight on the page, with no box and no ground. */
  bare?: boolean;
  links?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("@container", !bare && cn(SCENE_CARD, SCENE_CARD_HERO, "rounded-[10px]"))}>
      <div role="img" aria-label={alt} className={cn(g.stage, styles.stage, bare && styles.bare)} style={{ "--ww": ww, "--wh": wh } as CSSProperties}>
        {!bare && <div className={g.ground} />}
        <div className={styles.world}>
          {links && (
            <svg className={styles.links} viewBox={`0 0 ${ww} ${wh}`} aria-hidden>
              {links}
            </svg>
          )}
          {children}
        </div>
        {!bare && <div className={g.vignette} />}
      </div>
    </div>
  );
}

/**
 * The work queue of a claims administrator: each open claim with its line of business, its status as
 * a small tag and the time left to its service level.
 */
export function QueueGlassScene({ data }: { data: QueueSceneData }) {
  const cols = { "--cols": "minmax(0,1fr) minmax(0,1.05fr) calc(96 * var(--u))" } as CSSProperties;
  return (
    <Stage alt={data.alt} ww={1200} wh={820}>
      <div className={cn(g.gloss, styles.card, styles.large, styles.mid)} style={at(110, 410, 980)}>
        <p className={styles.title}>{data.title}</p>
        <p className={styles.sub}>{data.subtitle}</p>
        <div className={styles.rows} style={cols}>
          <p className={cn(styles.row, styles.heads)}>
            <span className={g.lab}>{data.columns.claim}</span>
            <span className={g.lab}>{data.columns.status}</span>
            <span className={cn(g.lab, styles.num)}>{data.columns.sla}</span>
          </p>
          {data.rows.map((row) => (
            <p key={row.reference} className={styles.row}>
              <span>
                {row.reference}
                <span className={styles.kind}>{row.kind}</span>
              </span>
              <span className={cn(styles.chip, styles[row.status])}>{row.label}</span>
              <span className={styles.num}>{row.sla}</span>
            </p>
          ))}
          <p className={styles.foot}>
            <span>{data.totalLabel}</span>
            <span>{data.showingLabel}</span>
          </p>
        </div>
      </div>
    </Stage>
  );
}

export type ExchangeGlassData = {
  alt: string;
  /** The claims platform's side: what it sends. */
  platform: string;
  sent: string;
  fields: { label: string; value: string }[];
  /** The words on the two links between the sides. */
  out: string;
  back: string;
  /** True Aim's side: what comes back. */
  engine: string;
  returned: string;
  rows: { label: string; value: string }[];
};

/**
 * A claims platform and True Aim: the platform sends the claim, and the recommendation, its clause,
 * the amount and the record come back. Side by side at every width above a phone's.
 */
export function ExchangeGlassScene({ data }: { data: ExchangeGlassData }) {
  const cols = { "--cols": "auto minmax(0,1fr)" } as CSSProperties;
  const side = (label: string, title: string, rows: { label: string; value: string }[], place: CSSProperties) => (
    <div className={cn(g.gloss, styles.card, styles.large, styles.mid)} style={place}>
      <div className={styles.head}>
        <p className={styles.title}>{title}</p>
        <p className={g.lab}>{label}</p>
      </div>
      <div className={styles.rows} style={cols}>
        {rows.map((row) => (
          <p key={row.label} className={styles.row}>
            <span className={styles.quiet}>{row.label}</span>
            <span className={styles.num}>{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  );
  return (
    <Stage
      alt={data.alt}
      ww={1200}
      wh={820}
      links={
        <>
          <Link from={[532, 370]} to={[628, 370]} strong />
          <Link from={[628, 450]} to={[532, 450]} strong />
        </>
      }
    >
      {side(data.platform, data.sent, data.fields, at(40, 410, 484))}
      <p className={cn(g.lab, styles.tag, styles.onlink)} style={at(580, 344, 0)}>
        {data.out}
      </p>
      <p className={cn(g.lab, styles.tag, styles.onlink)} style={at(580, 478, 0)}>
        {data.back}
      </p>
      {side(data.engine, data.returned, data.rows, at(636, 410, 524))}
    </Stage>
  );
}

/**
 * Routing by mandate: the claim meets the mandate's rules and takes one of four routes, each to the
 * desk the rule names. The first route is the one in force.
 */
export function MandateGlassScene({ data }: { data: RoutingGlassData }) {
  const desks = data.items.slice(0, 4);
  const top = (i: number) => 30 + i * 150;
  return (
    <Stage
      alt={data.alt}
      bare
      ww={1740}
      wh={640}
      links={
        <>
          <Link from={[290, 330]} to={[470, 330]} strong />
          {desks.map((desk, i) => (
            <Link key={desk.id} from={[950, 330]} to={[1160, top(i) + 60]} strong={i === 0} />
          ))}
        </>
      }
    >
      <div className={cn(g.gloss, styles.card, styles.fixed)} style={at(0, 270, 290, 120)}>
        <p className={styles.title}>{data.claimLabel}</p>
      </div>
      <div className={cn(g.gloss, styles.card, styles.large, styles.mid)} style={at(478, 330, 472)}>
        <p className={styles.title}>{data.rulesLabel}</p>
      </div>
      {desks.map((desk, i) => (
        <div key={desk.id} className={cn(g.gloss, styles.card, styles.fixed)} style={at(1168, top(i), 572, 120)}>
          <p className={styles.name}>{desk.desk}</p>
          <p className={styles.note}>{desk.when}</p>
        </div>
      ))}
    </Stage>
  );
}

/**
 * One claim record between its channels and its parties: the claim arrives on any channel, becomes
 * one record, and each party sees its own part of it.
 */
export function PartiesGlassScene({ data }: { data: FlowGlassData }) {
  const cols = { "--cols": "auto minmax(0,1fr)" } as CSSProperties;
  const channels = data.channels.slice(0, 4);
  const parties = data.parties.slice(0, 4);
  const channelTop = (i: number) => 135 + i * 122;
  const partyTop = (i: number) => 60 + i * 154;
  return (
    <Stage
      alt={data.alt}
      bare
      ww={1740}
      wh={700}
      links={
        <>
          {channels.map((channel, i) => (
            <Link key={channel} from={[340, channelTop(i) + 46]} to={[592, 300 + i * 40]} strong={i === 0} />
          ))}
          {parties.map((party, i) => (
            <Link key={party.name} from={[1160, 300 + i * 40]} to={[1302, partyTop(i) + 63]} strong={i === 0} />
          ))}
        </>
      }
    >
      <p className={cn(g.lab, styles.tag)} style={{ ...at(0, 100, 0), transform: "none" }}>
        {data.channelsLabel}
      </p>
      <div className={styles.pairup}>
        {channels.map((channel, i) => (
          <div key={channel} className={cn(g.gloss, styles.card, styles.fixed)} style={at(0, channelTop(i), 340, 92)}>
            <p className={styles.name}>{channel}</p>
          </div>
        ))}
      </div>
      <div className={cn(g.gloss, styles.card, styles.large, styles.mid)} style={at(600, 360, 560)}>
        <div className={styles.head}>
          <p className={styles.title}>{data.record.title}</p>
          <p className={g.lab}>{data.record.status}</p>
        </div>
        <div className={styles.rows} style={cols}>
          {data.record.fields.map((field) => (
            <p key={field.label} className={styles.row}>
              <span className={styles.quiet}>{field.label}</span>
              <span className={styles.num}>{field.value}</span>
            </p>
          ))}
        </div>
      </div>
      <p className={cn(g.lab, styles.tag)} style={{ ...at(1310, 25, 0), transform: "none" }}>
        {data.partiesLabel}
      </p>
      {parties.map((party, i) => (
        <div key={party.name} className={cn(g.gloss, styles.card, styles.fixed)} style={at(1310, partyTop(i), 430, 126)}>
          <p className={styles.name}>{party.name}</p>
          <p className={styles.note}>{party.text}</p>
        </div>
      ))}
    </Stage>
  );
}
