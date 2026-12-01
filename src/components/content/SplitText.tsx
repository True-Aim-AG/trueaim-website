import Image from "next/image";
import { ButtonLink } from "@/components/brand/Button";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { section, type Tone } from "./surface";

export type SplitImage = { src: string; alt: string; width: number; height: number };

/** Feathers Anna's square renders so they sit on the page rather than as a pasted rectangle. */
const FEATHER = "radial-gradient(115% 105% at 50% 42%, #000 52%, transparent 100%)";

/** Text beside an optional image or graphic. Children render under the paragraphs. */
export function SplitText({
  cap,
  heading,
  headingLevel = "h2",
  paragraphs,
  image,
  visual,
  imageSide = "right",
  align = "left",
  link,
  tone = "white",
  largeImage,
  children,
}: {
  cap?: string;
  heading: string;
  headingLevel?: "h1" | "h2" | "h3";
  paragraphs: string[];
  image?: SplitImage;
  visual?: React.ReactNode;
  imageSide?: "left" | "right";
  /** Right-aligned copy reads towards a graphic on the left. */
  align?: "left" | "right";
  link?: { href: string; label: string };
  tone?: Tone;
  /** A larger render, where the text beside it is long. */
  largeImage?: boolean;
  children?: React.ReactNode;
}) {
  const Heading = headingLevel;
  const art = visual ?? (image && (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className={cn("mx-auto h-auto w-full", largeImage ? "max-w-[480px]" : "max-w-[380px]")}
      style={{ WebkitMaskImage: FEATHER, maskImage: FEATHER }}
    />
  ));
  return (
    <section className={section(tone)}>
      <div
        className={cn(
          "mx-auto grid max-w-7xl items-center gap-14",
          art && "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-20",
        )}
      >
        <Reveal className={cn("max-w-[70ch]", imageSide === "left" && art && "lg:order-2", align === "right" && "lg:ml-auto lg:text-right")}>
          {cap && <p className="mb-4 text-caption-sm text-accent">{cap}</p>}
          <Heading className="whitespace-pre-line font-display text-[30px] font-bold leading-[1.15] text-strong text-balance md:text-[40px]">
            {heading}
          </Heading>
          <div className="mt-6 space-y-6 text-[18px] leading-[30px] text-body">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {children}
          {link && (
            <div className={cn("mt-9", align === "right" && "lg:flex lg:justify-end")}>
              <ButtonLink href={link.href} variant="primary" size="lg">
                {link.label}
              </ButtonLink>
            </div>
          )}
        </Reveal>
        {art && (
          <Reveal
            delay={0.15}
            className={cn("relative grid min-h-[320px] place-items-center", imageSide === "left" && "lg:order-1")}
          >
            {art}
          </Reveal>
        )}
      </div>
    </section>
  );
}
