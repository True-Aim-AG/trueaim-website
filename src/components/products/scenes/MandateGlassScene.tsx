"use client";

import { useCallback, useRef } from "react";

import { cn } from "@/lib/utils";

import { GlassPause, easeInOut, seg, useGlassLoop } from "./glass";
import g from "./glass.module.css";
import type { RoutingGlassData } from "./RoutingGlassScene";
import { LINK, Stage, at } from "./SegmentStills";
import styles from "./SegmentStills.module.css";

type Point = [number, number];

/** One route's share of the loop, in seconds: the point runs to the rules, then on to the desk, and rests. */
const TO_RULES = [0.2, 1.1];
const TO_DESK = [1.25, 2.4];
const STEP = 3;

/** A link as SegmentStills draws it: level out of the first card, level into the next. */
const curve = (from: Point, to: Point) => {
  const mid = (from[0] + to[0]) / 2;
  return { d: `M${from[0]} ${from[1]} C${mid} ${from[1]} ${mid} ${to[1]} ${to[0]} ${to[1]}`, from, to, mid };
};
/** The place x of the way along such a link. */
function along({ from, to, mid }: ReturnType<typeof curve>, x: number): Point {
  const k = 1 - x;
  const b = (p0: number, p1: number, p2: number, p3: number) => k * k * k * p0 + 3 * k * k * x * p1 + 3 * k * x * x * p2 + x * x * x * p3;
  return [b(from[0], mid, mid, to[0]), b(from[1], from[1], to[1], to[1])];
}

/**
 * Routing by mandate: the claim meets the routing rules and takes one of four routes, each to the
 * desk the rule names. A small point runs from the claim to the rules and on to each desk in turn;
 * the route in use is drawn stronger. The whole figure is the pause control, and under reduced
 * motion it stands still.
 */
export function MandateGlassScene({ data }: { data: RoutingGlassData }) {
  const desks = data.items.slice(0, 4);
  const top = (i: number) => 30 + i * 150;
  const first = curve([290, 330], [470, 330]);
  const routes = desks.map((_, i) => curve([950, 330], [1160, top(i) + 60]));

  const rootRef = useRef<HTMLDivElement>(null);
  const prepare = useCallback(
    (root: HTMLElement) => {
      const point = root.querySelector<SVGCircleElement>("[data-point]");
      const links = Array.from(root.querySelectorAll<SVGGElement>("[data-route]"));
      return (t: number) => {
        if (!point) return;
        const route = Math.floor(t / STEP) % routes.length;
        const local = t % STEP;
        const a = seg(local, TO_RULES[0], TO_RULES[1]);
        const b = seg(local, TO_DESK[0], TO_DESK[1]);
        const [x, y] = b > 0 ? along(routes[route], easeInOut(b)) : along(first, easeInOut(a));
        point.setAttribute("cx", x.toFixed(1));
        point.setAttribute("cy", y.toFixed(1));
        // the point shows only while it travels, and fades at both ends of the way
        point.setAttribute("opacity", (Math.min(seg(local, 0.2, 0.45), 1 - seg(local, 2.25, 2.4)) * 0.9).toFixed(2));
        links.forEach((link, i) => link.setAttribute("opacity", i === route ? "0.75" : "0.32"));
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the routes follow the number of desks only
    [desks.length],
  );
  const { playing, toggle } = useGlassLoop(rootRef, STEP * routes.length, 0, prepare);

  return (
    <div ref={rootRef} className="relative">
      <Stage
        alt={data.alt}
        bare
        ww={1740}
        wh={640}
        links={
          <>
            <g opacity={0.75}>
              <path {...LINK} d={first.d} />
              <circle cx={first.to[0]} cy={first.to[1]} r={5.5} fill="#5151DB" />
            </g>
            {routes.map((route, i) => (
              <g key={desks[i].id} data-route opacity={i === 0 ? 0.75 : 0.32}>
                <path {...LINK} d={route.d} />
                <circle cx={route.to[0]} cy={route.to[1]} r={5.5} fill="#5151DB" />
              </g>
            ))}
            <circle data-point r={7} fill="#5151DB" opacity={0} />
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
      <GlassPause playing={playing} toggle={toggle} pause={data.pause} play={data.play} />
    </div>
  );
}
