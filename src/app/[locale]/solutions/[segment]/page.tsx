import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { solutions, findSolution, type Solution } from "@/data/solutions";
import { products, type Product } from "@/data/products";
import {
  CoverCards,
  CtaBand,
  FaqSection,
  FeatureCards,
  FigureSection,
  Points,
  PageHero,
  Quote,
  SplitText,
  type FaqItem,
  type FeatureCard,
  type Point,
  type HeroTexture,
  type Tone,
} from "@/components/content";
import {
  ClaimScene,
  CoverageGlassScene,
  FlowScene,
  QueueScene,
  RecordGlassScene,
  RecordScene,
  productIcons,
  type ClaimSceneData,
  type CoverageGlassData,
  type FlowSceneData,
  type QueueSceneData,
  type RecordGlassData,
  type RecordSceneData,
} from "@/components/products";
import type { BrandIconName } from "@/components/brand/BrandIcon";
import { PageSeo } from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string; segment: string }> };
type Translate = Awaited<ReturnType<typeof getTranslations<"solutionPages">>>;

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map(({ segment }) => ({ segment }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, segment } = await params;
  const solution = findSolution(segment);
  if (!solution) return {};
  return pageMetadata(locale, `/solutions/${solution.segment}`);
}

/** Brand icons for each page's first row of cards, in the order of the copy (V5). */
const icons: Partial<Record<Solution["key"], BrandIconName[]>> = {
  brokers: ["ingestion", "decision", "structure"],
  tpas: ["learning-loop", "rules", "traceability"],
  warranty: ["decision", "quality", "human-review"],
};

/** The products each page links to under "Where True Aim can help", in the prototype's order. */
const help: Partial<Record<Solution["key"], Product["key"][]>> = {
  brokers: ["claimsDecisioning", "damageReporting", "invoiceBenchmarking"],
  tpas: ["claimsDecisioning", "invoiceBenchmarking", "damageReporting"],
  claimsTech: ["claimsDecisioning", "invoiceBenchmarking", "otus"],
};

/** The brand texture and crop behind each hero, as the prototype assigns them. */
const textures: Record<Solution["key"], HeroTexture> = {
  insurers: { name: "circ", position: "50% 50%" },
  brokers: { name: "glass", position: "88% 78%" },
  tpas: { name: "circ", position: "88% 78%" },
  warranty: { name: "glass", position: "30% 10%" },
  claimsTech: { name: "circ", position: "30% 10%" },
};

/** Backgrounds alternate down each page; the FAQ takes the tone after the page's last section. */
const faqTone: Record<Solution["key"], Tone> = {
  insurers: "white",
  brokers: "white",
  tpas: "white",
  warranty: "white",
  claimsTech: "white",
};

function visual(solution: Solution, t: Translate) {
  const scene = `${solution.key}.hero.scene`;
  switch (solution.key) {
    case "insurers":
      return <CoverageGlassScene data={t.raw(scene) as CoverageGlassData} />;
    case "warranty":
      return <ClaimScene data={t.raw(scene) as ClaimSceneData} hero />;
    case "brokers":
      return <FlowScene data={t.raw(scene) as FlowSceneData} hero />;
    case "tpas":
      return <QueueScene data={t.raw(scene) as QueueSceneData} hero />;
    case "claimsTech":
      return <RecordScene data={t.raw(scene) as RecordSceneData} hero />;
  }
}

function sections(solution: Solution, t: Translate) {
  const key = solution.key;
  const benefits = (tone: Tone) => (
    <FeatureCards
      heading={t(`${key}.benefits.heading`)}
      items={(t.raw(`${key}.benefits.items`) as FeatureCard[]).map((item, index) => ({ ...item, icon: icons[key]?.[index] }))}
      tone={tone}
    />
  );
  const helpCards = (tone: Tone) => (
    <FeatureCards
      heading={t("common.helpHeading")}
      items={(help[key] ?? []).map((product) => ({
        title: t(`common.help.${product}.title`),
        text: t(`common.help.${product}.text`),
        icon: productIcons[product],
        href: `/platform/${products.find((p) => p.key === product)!.slug}`,
        linkLabel: t(`common.help.${product}.link`),
      }))}
      tone={tone}
    />
  );

  switch (key) {
    // The pilot of the fuller page, in the layouts of the product pages: what the insurer gains, the
    // solutions in the order a claim meets them, one claim as its record, then security and integration.
    case "insurers":
      return (
        <>
          <SplitText
            heading={t(`${key}.gains.heading`)}
            paragraphs={t.raw(`${key}.gains.paragraphs`) as string[]}
            image={{ src: "/brand/3d/target.webp", alt: t(`${key}.gains.heading`), width: 640, height: 640 }}
            tone="white"
          >
            <Points items={t.raw(`${key}.gains.items`) as Point[]} />
          </SplitText>
          <FeatureCards
            heading={t(`${key}.solutions.heading`)}
            items={(t.raw(`${key}.solutions.items`) as { title: string; text: string; link: string }[]).map((item, index) => ({
              title: item.title,
              text: item.text,
              icon: productIcons[products[index].key],
              href: `/platform/${products[index].slug}`,
              linkLabel: item.link,
            }))}
            tone="tint"
          />
          <FigureSection heading={t(`${key}.example.heading`)} tone="white">
            <RecordGlassScene data={t.raw(`${key}.example.scene`) as RecordGlassData} />
          </FigureSection>
          <SplitText
            heading={t(`${key}.trust.heading`)}
            paragraphs={t.raw(`${key}.trust.paragraphs`) as string[]}
            image={{ src: "/brand/3d/shield.webp", alt: t(`${key}.trust.imageAlt`), width: 600, height: 600 }}
            link={{ href: "/trust", label: t(`${key}.trust.link`) }}
            tone="tint"
          >
            <Points items={t.raw(`${key}.trust.items`) as Point[]} />
          </SplitText>
        </>
      );
    case "brokers":
      return (
        <>
          {benefits("white")}
          {helpCards("tint")}
        </>
      );
    case "tpas":
      return (
        <>
          {benefits("white")}
          {helpCards("tint")}
        </>
      );
    case "warranty":
      return (
        <>
          {benefits("white")}
          <CoverCards
            heading={t(`${key}.story.heading`)}
            tone="tint"
            aside={<Quote text={t(`${key}.quote.text`)} name={t(`${key}.quote.name`)} role={t(`${key}.quote.role`)} inline />}
            items={[
              {
                cap: t(`${key}.story.caseStudy.cap`),
                title: t(`${key}.story.caseStudy.title`),
                text: t(`${key}.story.caseStudy.text`),
                href: "/case-studies/vehicle-warranty-claims",
                linkLabel: t(`${key}.story.caseStudy.link`),
                cover: { name: "glass", position: "12% 88%", size: "190%" },
                logo: { src: "/partners/nsa-garantie.webp", alt: t(`${key}.story.caseStudy.logoAlt`), width: 600, height: 191 },
              },
            ]}
          />
        </>
      );
    case "claimsTech":
      return (
        <>
          <SplitText
            heading={t(`${key}.team.heading`)}
            paragraphs={t.raw(`${key}.team.paragraphs`) as string[]}
            image={{ src: "/brand/3d/render-04.webp", alt: t(`${key}.team.imageAlt`), width: 560, height: 560 }}
            tone="white"
          >
            <Points items={t.raw(`${key}.team.items`) as Point[]} />
          </SplitText>
          {helpCards("tint")}
        </>
      );
  }
}

export default async function SolutionPage({ params }: Props) {
  const { locale, segment } = await params;
  setRequestLocale(locale);
  const solution = findSolution(segment);
  if (!solution) notFound();
  const t = await getTranslations({ locale, namespace: "solutionPages" });
  const key = solution.key;
  const faqs = t.raw(`${key}.faq`) as FaqItem[];
  const path = `/solutions/${solution.segment}`;

  return (
    <>
      <PageSeo locale={locale} path={path} template="page" faqs={faqs} />
      <PageHero
        title={t(`${key}.hero.title`)}
        summary={t(`${key}.hero.summary`)}
        buttons={[{ label: t("common.ctaDemo"), href: "/contact" }]}
        visual={visual(solution, t)}
        visualWidth={key === "insurers" ? 620 : undefined}
        texture={textures[key]}
      />
      {sections(solution, t)}
      <FaqSection heading={t("common.faqHeading")} faqs={faqs} tone={faqTone[key]} />
      <CtaBand
        heading={t("common.cta.heading")}
        lede={t("common.cta.lede")}
        buttons={[{ label: t("common.cta.button"), href: "/contact" }]}
      />
    </>
  );
}
