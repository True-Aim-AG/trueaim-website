import Image from "next/image";
import { ArrowRight, Check, Shield } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  BadgeRow,
  CARD,
  CARD_HOVER,
  CtaBand,
  PageHero,
  SECTION_LILAC,
  SectionHead,
  SplitText,
  type BadgeItem,
} from "@/components/content";
import { ShieldTick } from "@/components/brand";
import { HexDot } from "@/components/products/scenes/marks";
import { PageSeo } from "@/components/seo/PageSeo";
import { cn } from "@/lib/utils";
import { SWITZERLAND_OUTLINE, SWITZERLAND_VIEWBOX } from "./switzerland-outline";

const PATH = "/trust";

// Certifications first, then the frameworks the controls are aligned with,
// all on the icon the live page uses. The label on each comes from
// messages/<locale>/trust.json and says only what True Aim holds today.
const badges = ["iso27001", "soc2", "gdpr", "fadp", "dora"] as const;

const euAiActKeys = [
  "humanOversight",
  "transparency",
  "technicalDocumentation",
  "riskManagement",
  "dataGovernance",
  "accuracyRobustness",
] as const;

const residencyKeys = ["swissDataCentre", "euProcessingZones", "noThirdCountry"] as const;

// The sub-processor list keeps its URL for contracts and is not linked from here.
const documents = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "cookies", href: "/cookies" },
  { key: "paia", href: "/paia" },
  { key: "aiTransparency", href: "/ai-transparency" },
] as const;

/**
 * Switzerland as one piece of glass: the country's outline cuts the glass material, a soft shade
 * lies under it and a rim of light runs along the border. No frame, no pin.
 */
function ResidencyVisual({ label }: { label: string }) {
  const { width, height } = SWITZERLAND_VIEWBOX;
  return (
    <div className="relative w-full max-w-[560px]" style={{ aspectRatio: `${width} / ${height}` }}>
      <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <path id="switzerland-outline" d={SWITZERLAND_OUTLINE} />
          <clipPath id="switzerland-clip" clipPathUnits="objectBoundingBox">
            <use href="#switzerland-outline" transform={`scale(${1 / width} ${1 / height})`} />
          </clipPath>
          <filter id="switzerland-shade" x="-20%" y="-20%" width="140%" height="150%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>
        <use
          href="#switzerland-outline"
          transform="translate(0 22)"
          filter="url(#switzerland-shade)"
          style={{ fill: "color-mix(in oklab, var(--glass-shade) 20%, transparent)" }}
        />
      </svg>
      <div aria-hidden className="glass absolute inset-0" style={{ clipPath: "url(#switzerland-clip)" }} />
      <svg aria-hidden viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="switzerland-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--glass-rim-hi)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--glass-rim-lo)" }} />
            <stop offset="1" style={{ stopColor: "var(--glass-rim-hi)" }} />
          </linearGradient>
        </defs>
        <use href="#switzerland-outline" fill="none" stroke="url(#switzerland-rim)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="absolute left-[52%] top-[52%] -translate-x-1/2 -translate-y-1/2 font-display text-[17px] font-semibold tracking-[0.01em] text-strong">
        {label}
      </p>
    </div>
  );
}

export default async function TrustPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("trust");

  const badgeItems: BadgeItem[] = badges.map((key) => {
    const status = t(`badges.items.${key}.status`) as "certified" | "nda" | "pending" | "aligned";
    return {
      icon:
        status === "certified" || status === "nda" ? <ShieldTick strokeWidth={1.5} className="h-7 w-7" /> : <Shield strokeWidth={1.5} className="h-7 w-7" />,
      caption: t(`badges.statusLabels.${status}`),
      title: t(`badges.items.${key}.name`),
      text: t(`badges.items.${key}.description`),
    };
  });

  return (
    <>
      <PageSeo locale={locale} path={PATH} template="trust" />

      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        summary={t("hero.summary")}
        buttons={[{ label: t("hero.button"), href: "/contact" }]}
        texture={{ name: "glass" }}
        visual={
          <Image
            src="/brand/3d/lock.webp"
            alt={t("hero.imageAlt")}
            width={420}
            height={420}
            className="mx-auto h-auto w-full max-w-[420px] drop-shadow-[0_30px_40px_rgba(44,43,42,.22)]"
            priority
          />
        }
      />

      {/* Sections alternate: white, lilac, white, lilac. */}
      <BadgeRow heading={t("badges.heading")} items={badgeItems} />

      {/* EU AI Act: the live page's panels, each with a blue tick. */}
      <section className={SECTION_LILAC}>
        <div className="mx-auto max-w-7xl">
          <SectionHead heading={t("euAiAct.heading")} lede={t("euAiAct.intro")} />
          <ul className="grid grid-cols-1 gap-[29px] md:grid-cols-2 lg:grid-cols-3">
            {euAiActKeys.map((key) => (
              <li key={key} className={cn(CARD, "flex h-full flex-col gap-3 p-8")}>
                <div className="flex items-start gap-3">
                  <Check strokeWidth={2.5} className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <h3 className="font-display text-[20px] font-semibold leading-[1.3] tracking-[0.01em] text-strong">
                    {t(`euAiAct.features.${key}.requirement`)}
                  </h3>
                </div>
                <p className="pl-8 text-[15px] leading-[1.55] text-muted">{t(`euAiAct.features.${key}.description`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SplitText
        heading={t("humanInLoop.heading")}
        paragraphs={[t("humanInLoop.p1"), t("humanInLoop.p2")]}
        image={{ src: "/brand/3d/shield.webp", alt: t("humanInLoop.imageAlt"), width: 600, height: 600 }}
      />

      <SplitText
        heading={t("dataResidency.heading")}
        paragraphs={[t("dataResidency.description")]}
        visual={<ResidencyVisual label={t("dataResidency.mapLabel")} />}
        tone="tint"
      >
        <ul className={cn(CARD, "mt-8 divide-y divide-hairline")}>
          {residencyKeys.map((key) => (
            <li key={key} className="flex items-start gap-4 px-6 py-5">
              <HexDot className="mt-1.5 h-3.5 w-3.5" />
              <div>
                <p className="font-display text-[17px] font-semibold leading-[1.35] text-strong">{t(`dataResidency.items.${key}.title`)}</p>
                <p className="mt-1 text-[15px] leading-[1.55] text-muted">{t(`dataResidency.items.${key}.description`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </SplitText>

      <section className={SECTION_LILAC}>
        <div className="mx-auto max-w-7xl">
          <SectionHead heading={t("documents.heading")} className="mb-10" />
          <ul className="grid grid-cols-1 gap-[29px] md:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <li key={doc.key}>
                <Link href={doc.href} className={cn(CARD, CARD_HOVER, "flex items-center justify-between gap-4 px-8 py-6")}>
                  <span className="font-display text-[20px] font-semibold leading-[1.3] tracking-[0.01em] text-strong">
                    {t(`documents.items.${doc.key}.title`)}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand heading={t("cta.heading")} lede={t("cta.description")} buttons={[{ label: t("cta.button"), href: "/contact" }]} />
    </>
  );
}
