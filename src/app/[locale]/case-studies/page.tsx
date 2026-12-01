import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CARD, CARD_HOVER, CtaBand, PageHero, SECTION } from "@/components/content";
import { PageSeo } from "@/components/seo/PageSeo";
import { caseStudies, localizeCaseStudy, type CaseStudy, type CaseStudyCopy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/case-studies");
}

const READ_LINK = "inline-flex items-center gap-2 text-sm font-medium text-accent";

/** The first study as the hero graphic: the title with the client's logo beside it, the figures and the way in. */
function ResultsCard({ study, readLabel }: { study: CaseStudy; readLabel: string }) {
  return (
    <div className={cn(CARD, "p-8")}>
      <div className="flex items-start justify-between gap-6">
        <p className="font-display text-[22px] font-semibold leading-[1.3] tracking-[0.01em] text-strong text-balance">{study.title}</p>
        {study.customer.logo && (
          <Image src={study.customer.logo} alt={study.customer.name} width={600} height={191} className="h-10 w-auto shrink-0" />
        )}
      </div>
      {/* Fixed columns, so the three labels start on the same line. */}
      <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
        {study.metrics.map((metric) => (
          <li key={metric.label} className="grid grid-cols-[1.25rem_9.5rem_minmax(0,1fr)] items-center gap-4 py-3.5">
            <Check strokeWidth={2.5} className="h-5 w-5 text-accent" aria-hidden />
            <span className="font-display text-[24px] font-semibold leading-none text-strong tabular-nums">{metric.value}</span>
            <span className="text-[14px] leading-[1.45] text-muted">{metric.label}</span>
          </li>
        ))}
      </ul>
      <Link href={`/case-studies/${study.slug}`} className={cn(READ_LINK, "mt-6 hover:underline")}>
        {readLabel}
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
      </Link>
    </div>
  );
}

export default async function CaseStudiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("caseStudies");
  // The locale's copy for a study lives under caseStudies.studies.<slug>; the data file keeps the English.
  const studies = caseStudies.map((cs) =>
    localizeCaseStudy(cs, t.has(`studies.${cs.slug}`) ? (t.raw(`studies.${cs.slug}`) as CaseStudyCopy) : undefined),
  );
  const featured = studies[0];
  const single = studies.length === 1;

  return (
    <>
      <PageSeo locale={locale} path="/case-studies" template="collection" />

      <PageHero
        title={t("hero.title")}
        summary={t("hero.summary")}
        buttons={[{ label: t("hero.button"), href: "/contact" }]}
        texture={{ name: "glass", position: "100% 100%" }}
        visual={featured ? <ResultsCard study={featured} readLabel={t("featured.readFullStudy")} /> : undefined}
      />

      {/* The hero already ends in open space, so the study follows it closely, as the cards do on Partners. */}
      <section className={cn(SECTION, "pt-0")}>
        <div className="mx-auto max-w-7xl">
          {/* A single study fills the row as one wide card, texture on the left and text on the right; more than one stand in a grid. */}
          <ul className={cn("grid grid-cols-1 gap-[29px]", !single && "md:grid-cols-2 lg:grid-cols-3")}>
            {studies.map((study) => (
              <li key={study.slug}>
                <Link href={`/case-studies/${study.slug}`} className={cn(CARD, CARD_HOVER, "flex h-full flex-col overflow-hidden", single && "lg:flex-row")}>
                  <div
                    className={cn("relative h-32 bg-cover", single && "h-40 lg:h-auto lg:min-h-[300px] lg:w-[42%] lg:shrink-0")}
                    style={{ backgroundImage: "url(/brand/textures/circular-light-section.webp)", backgroundPosition: "12% 88%" }}
                  >
                    {study.customer.logo && (
                      <Image
                        src={study.customer.logo}
                        alt={study.customer.name}
                        width={600}
                        height={191}
                        className={cn(
                          "absolute bottom-6 left-7 w-auto rounded-[8px] bg-white shadow-swatch",
                          // On the wide card the logo stands large in the middle of the texture.
                          single
                            ? "h-16 px-5 py-3 lg:bottom-auto lg:left-1/2 lg:top-1/2 lg:h-[120px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rounded-[14px] lg:px-8 lg:py-5"
                            : "h-11 px-4 py-2",
                        )}
                      />
                    )}
                  </div>
                  <div className={cn("flex flex-1 flex-col gap-4 p-8", single && "lg:justify-center lg:p-12")}>
                    <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">{study.customer.industry}</p>
                    <h2 className={cn("font-display text-[20px] font-semibold leading-[1.3] tracking-[0.01em] text-strong", single && "lg:text-[26px]")}>{study.title}</h2>
                    <p className={cn("text-[15px] leading-[1.55] text-muted", single && "lg:max-w-[52ch] lg:text-[17px]")}>{study.challenge}</p>
                    <span className={cn(READ_LINK, "pt-2", !single && "mt-auto")}>
                      {t("featured.readFullStudy")}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand heading={t("cta.heading")} lede={t("cta.description")} buttons={[{ label: t("cta.bookDemo"), href: "/contact" }]} />
    </>
  );
}
