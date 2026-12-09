/**
 * Shared surface classes: rounded cards with a 1px ring inside the shadow,
 * and sections whose backgrounds alternate down the page, white under the
 * hero, then the mockup's lilac, then white again.
 */

/** A card: a tile of the glass material (the `glass` utility in globals.css), 24px radius. */
export const CARD = "glass rounded-[24px]";

/** A clickable card lifts and a thin blue line draws round it. */
export const CARD_HOVER =
  "transition-[box-shadow,transform] duration-300 ease-brand hover:-translate-y-[3px] hover:shadow-[var(--glass-bevel),0_0_0_1px_rgba(81,81,219,.32),0_18px_36px_-14px_rgba(44,43,42,.22)] focus-within:shadow-[var(--glass-bevel),0_0_0_3px_var(--focus-ring)]";

/** Section backgrounds: white, or the mockup's lilac that alternates with it. */
export type Tone = "white" | "tint";

/** Sections are see-through: the page ground shows through every section. The tone is kept so pages can still say which sections belong together. */
const TONES: Record<Tone, string> = { white: "bg-transparent", tint: "bg-transparent" };

/**
 * The section wrapper for a tone. Every section has the same space above it (the
 * section-y class in globals.css: 160px on desktop, 96px on a phone) and none below,
 * so the gap between two sections is the same everywhere. The last section before
 * the dark closing band or the footer gets the same space below it.
 */
export function section(tone: Tone = "white") {
  return `${TONES[tone]} px-6 section-y`;
}

export const SECTION = section("white");
export const SECTION_LILAC = section("tint");

/** Product-scene chrome: the rounded card the prototype draws its screens in. */
export const SCENE_CARD =
  "overflow-hidden rounded-[10px] bg-card font-body text-[12.5px] leading-normal text-body shadow-[0_0_0_1px_rgba(44,43,42,.09),var(--shadow-card)]";

/** The same scene on a textured hero: a white ring and a long soft shadow. */
export const SCENE_CARD_HERO =
  "shadow-[0_0_0_1px_rgba(255,255,255,.75),0_30px_60px_-30px_rgba(44,43,42,.35),var(--shadow-card)]";

/**
 * Cards in a grid line their rows up with their neighbours: each card is a
 * subgrid over the parent's rows, so icons, titles, texts and links sit on
 * the same lines across the row without fixed heights. The card sets the
 * gap between its own rows; the parent keeps the gap between cards.
 */
export const CARD_GRID = "grid grid-rows-subgrid content-start gap-y-3";
export const ROW_SPAN: Record<number, string> = { 2: "row-span-2", 3: "row-span-3", 4: "row-span-4", 5: "row-span-5" };
export const CARD_TITLE = "font-display text-[20px] font-semibold leading-[1.3] tracking-[0.01em] text-strong";
export const CARD_TEXT = "text-[15px] leading-[1.55] text-muted";
