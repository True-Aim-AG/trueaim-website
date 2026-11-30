import Image from "next/image";

import { cn } from "@/lib/utils";

import g from "./glass.module.css";
import styles from "./HubGlassScenes.module.css";
import { Link, Stage, at } from "./SegmentStills";
import s from "./SegmentStills.module.css";

type Logo = { name: string; src: string; width: number; height: number };

/**
 * The Partners hero: True Aim in the middle and its partners on both sides, each on a glass card
 * and linked to the centre. Drawn as the coverage hero is. Takes six partners, three on each side.
 */
export function PartnersGlassScene({ alt, home, partners }: { alt: string; home: Logo; partners: Logo[] }) {
  const top = (i: number) => 130 + (i % 3) * 200;
  const left = (i: number) => i < 3;
  return (
    <Stage
      alt={alt}
      ww={1200}
      wh={820}
      links={partners.map((partner, i) => (
        <Link
          key={partner.name}
          from={[left(i) ? 430 : 770, 410 + ((i % 3) - 1) * 34]}
          to={[left(i) ? 338 : 862, top(i) + 80]}
          strong={i % 3 === 1}
        />
      ))}
    >
      <div className={cn(g.gloss, s.card, s.fixed, styles.plate)} style={at(430, 310, 340, 200)}>
        <Image src={home.src} alt="" width={home.width} height={home.height} className={cn(styles.logo, styles.home)} />
      </div>
      <div className={s.pairup}>
        {partners.map((partner, i) => (
          <div key={partner.name} className={cn(g.gloss, s.card, s.fixed, styles.plate)} style={at(left(i) ? 40 : 870, top(i), 290, 160)}>
            <Image src={partner.src} alt="" width={partner.width} height={partner.height} className={styles.logo} />
          </div>
        ))}
      </div>
    </Stage>
  );
}

export type BlogGlassPost = { title: string; category: string; date: string; readTime: string; author?: { name: string; image: string } };

/**
 * The Blog hero: the latest articles as three glass cards, each with its subject, its title and
 * the person who wrote it. Drawn as the coverage hero is.
 */
export function BlogGlassScene({ alt, posts }: { alt: string; posts: BlogGlassPost[] }) {
  return (
    <Stage alt={alt} ww={1200} wh={820}>
      {posts.slice(0, 3).map((post, i) => (
        <div key={post.title} className={cn(g.gloss, s.card)} style={at(50 + i * 100, 40 + i * 248, 900)}>
          <div className={s.head}>
            <p className={g.lab}>{post.category}</p>
            <p className={g.lab}>{post.date}</p>
          </div>
          <p className={cn(s.title, styles.headline)}>{post.title}</p>
          <p className={styles.by}>
            {post.author && <Image src={post.author.image} alt="" width={96} height={96} className={styles.face} />}
            {post.author && <span className={styles.who}>{post.author.name}</span>}
            <span className={styles.time}>{post.readTime}</span>
          </p>
        </div>
      ))}
    </Stage>
  );
}
