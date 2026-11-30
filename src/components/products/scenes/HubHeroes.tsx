"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { GlassPause, useGlassLoop } from "./glass";
import styles from "./HubHeroes.module.css";

type Logo = { name: string; src: string; width: number; height: number };

/** One turn of a band, in seconds: slow enough to read every logo as it passes. */
const TURN = 90;
/** The two bands: half-widths and half-heights as parts of the figure, their tilt, and their direction. */
const BANDS = [
  { rx: 0.4, ry: 0.3, tilt: -0.16, dir: 1, cy: -0.04 },
  { rx: 0.3, ry: 0.2, tilt: 0.2, dir: -1, cy: 0.04 },
];

/**
 * The Partners hero: the partners' logos drift on two slow bands that turn in opposite directions.
 * A logo at the front is full size and in colour; at the back it is smaller, paler and grey. There
 * is no box and no line. The whole figure is the pause control; under reduced motion it stands still.
 */
export function PartnerOrbit({ alt, logos, pause, play }: { alt: string; logos: Logo[]; pause: string; play: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const prepare = useCallback((root: HTMLElement) => {
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-logo]"));
    const w = root.clientWidth;
    const h = root.clientHeight;
    const perBand = Math.ceil(items.length / BANDS.length);
    return (t: number) => {
      items.forEach((el, i) => {
        const band = BANDS[i % BANDS.length];
        const place = Math.floor(i / BANDS.length) / perBand + (i % BANDS.length) / (2 * perBand);
        const a = (band.dir * (t / TURN) + place) * 2 * Math.PI;
        const x0 = band.rx * w * Math.cos(a);
        const y0 = band.ry * h * Math.sin(a);
        const x = x0 * Math.cos(band.tilt) - y0 * Math.sin(band.tilt);
        const y = x0 * Math.sin(band.tilt) + y0 * Math.cos(band.tilt) + band.cy * h;
        // 0 at the back of the band, 1 at the front
        const near = (Math.sin(a) + 1) / 2;
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.78 + 0.22 * near).toFixed(3)})`;
        el.style.opacity = (0.5 + 0.45 * near).toFixed(3);
        el.style.filter = `grayscale(${(1 - near).toFixed(2)})`;
        el.style.zIndex = String(Math.round(near * 10));
      });
    };
  }, []);
  const { playing, toggle } = useGlassLoop(rootRef, TURN, 0, prepare);

  return (
    <div ref={rootRef} role="img" aria-label={alt} className={styles.orbit}>
      {logos.map((logo) => (
        <div key={logo.name} data-logo className={styles.item}>
          {/* Every logo covers about the same area, whatever its shape: a wide one is wider and lower, a square one narrower and taller. */}
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            className={styles.logo}
            style={{ width: `${Math.min(100, 58 * Math.sqrt(logo.width / logo.height)).toFixed(1)}%` }}
          />
        </div>
      ))}
      <GlassPause playing={playing} toggle={toggle} pause={pause} play={play} />
    </div>
  );
}

export type CollageAuthor = { slug: string; name: string; image: string };

/** The Blog hero: the people who write the articles, as three overlapping portraits. Each leads to its author page. */
export function AuthorCollage({ authors }: { authors: CollageAuthor[] }) {
  return (
    <ul className={styles.collage}>
      {authors.slice(0, 3).map((author, i) => (
        <li key={author.slug} className={cn(styles.tile, styles[`tile${i}`])}>
          <Link href={`/authors/${author.slug}`} aria-label={author.name} className={styles.face}>
            <Image src={author.image} alt="" width={480} height={600} className={styles.photo} />
            <span className={styles.name}>{author.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
