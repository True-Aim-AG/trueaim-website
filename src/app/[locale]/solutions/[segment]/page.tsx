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
  type HeroTexture,
  type Point,
  type SplitImage,
} from "@/components/content";
import {
  CoverageGlassScene,
  ExchangeGlassScene,
  LineBenchGlassScene,
  MandateGlassScene,
  OtusGlassScene,
  PartiesGlassScene,
  QueueGlassScene,
  RecordGlassScene,
  productIcons,
  type CoverageGlassData,
  type ExchangeGlassData,
  type FlowGlassData,
  type LineBenchGlassData,
  type OtusGlassData,
  type QueueSceneData,
  type RecordGlassData,
  type RoutingGlassData,
} from "@/components/products";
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

/** The solutions each page links to, in the order that reader meets them. The card copy is written per page. */
const cardOrder: Record<Solution["key"], Product["key"][]> = {
  insurers: ["dataExtraction", "claimsDecisioning", "invoiceBenchmarking", "damageReporting", "otus"],
  brokers: ["dataExtraction", "claimsDecisioning", "damageReporting", "invoiceBenchmarking", "otus"],
  tpas: ["dataExtraction", "claimsDecisioning", "invoiceBenchmarking", "damageReporting", "otus"],
  warranty: ["claimsDecisioning", "invoiceBenchmarking", "dataExtraction", "damageReporting", "otus"],
  claimsTech: ["claimsDecisioning", "dataExtraction", "invoiceBenchmarking", "damageReporting", "otus"],
};

/** The brand texture and crop behind each hero. There are two textures; no two pages share both texture and crop. */
const textures: Record<Solution["key"], HeroTexture> = {
  insurers: { name: "glass", position: "50% 50%" },
  brokers: { name: "circ", position: "88% 78%" },
  tpas: { name: "glass", position: "88% 78%" },
  warranty: { name: "glass", position: "30% 10%" },
  claimsTech: { name: "circ", position: "30% 10%" },
};

/** The render beside each page's gains. Its alt text is the section's heading. */
const gainsImage: Record<Solution["key"], Omit<SplitImage, "alt">> = {
  insurers: { src: "/brand/3d/target.webp", width: 640, height: 640 },
  brokers: { src: "/brand/3d/render-04.webp", width: 560, height: 560 },
  tpas: { src: "/brand/3d/target.webp", width: 640, height: 640 },
  warranty: { src: "/brand/3d/render-05.webp", width: 560, height: 560 },
  claimsTech: { src: "/brand/3d/render-04.webp", width: 560, height: 560 },
};

/**
 * The glass scene in each hero, chosen through that reader's eyes: an insurer sees a claim checked line by
 * line; a broker asks where a client's claim stands; an administrator sees the queue across mandates; a
 * warranty provider sees a garage estimate against the terms; a claims platform sees what it sends and
 * what comes back.
 */
function visual(solution: Solution, t: Translate) {
  const scene = `${solution.key}.hero.scene`;
  switch (solution.key) {
    case "insurers":
      return <CoverageGlassScene data={t.raw(scene) as CoverageGlassData} />;
    case "warranty":
      return <CoverageGlassScene data={t.raw(scene) as CoverageGlassData} levelPanels />;
    case "brokers":
      return <OtusGlassScene data={t.raw(scene) as OtusGlassData} />;
    case "tpas":
      return <QueueGlassScene data={t.raw(scene) as QueueSceneData} />;
    case "claimsTech":
      return <ExchangeGlassScene data={t.raw(scene) as ExchangeGlassData} />;
  }
}

/** The glass scene lower on the page: the record, the flow between the parties, routing by mandate, or a line on the benchmark. */
function example(solution: Solution, t: Translate) {
  const scene = `${solution.key}.example.scene`;
  switch (solution.key) {
    case "insurers":
    case "claimsTech":
      return <RecordGlassScene data={t.raw(scene) as RecordGlassData} />;
    case "brokers":
      return <PartiesGlassScene data={t.raw(scene) as FlowGlassData} />;
    case "tpas":
      return <MandateGlassScene data={t.raw(scene) as RoutingGlassData} />;
    case "warranty":
      return <LineBenchGlassScene data={t.raw(scene) as LineBenchGlassData} />;
  }
}

/**
 * Every page in the layouts of the product pages: what the segment gains, the solutions in the order a
 * claim meets them, one claim as a glass scene, proof where there is a case study, then security and
 * integration in short.
 */
function sections(solution: Solution, t: Translate) {
  const key = solution.key;
  const cards = (t.raw(`${key}.solutions.items`) as { title: string; text: string; link: string }[]).map((item, index) => {
    const product = cardOrder[key][index];
    return {
      title: item.title,
      text: item.text,
      icon: productIcons[product],
      href: `/platform/${products.find((p) => p.key === product)!.slug}`,
      linkLabel: item.link,
    };
  });
  return (
    <>
      <SplitText
        heading={t(`${key}.gains.heading`)}
        paragraphs={t.raw(`${key}.gains.paragraphs`) as string[]}
        image={{ ...gainsImage[key], alt: t(`${key}.gains.heading`).replace(/\n/g, " ") }}
        largeImage
        tone="white"
      >
        <Points items={t.raw(`${key}.gains.items`) as Point[]} />
      </SplitText>
      <FeatureCards heading={t(`${key}.solutions.heading`)} wide threeTwo items={cards} tone="tint" />
      <FigureSection heading={t(`${key}.example.heading`)} tone="white" wide>
        {example(solution, t)}
      </FigureSection>
      {key === "warranty" && (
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
      )}
      <SplitText
        heading={t("common.trust.heading")}
        paragraphs={t.raw("common.trust.paragraphs") as string[]}
        image={{ src: "/brand/3d/shield.webp", alt: t("common.trust.imageAlt"), width: 600, height: 600 }}
        link={{ href: "/trust", label: t("common.trust.link") }}
        tone="tint"
      >
        <Points items={t.raw("common.trust.items") as Point[]} />
      </SplitText>
    </>
  );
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
        visualWidth={620}
        texture={textures[key]}
      />
      {sections(solution, t)}
      <FaqSection heading={t("common.faqHeading")} faqs={faqs} tone="white" />
      <CtaBand
        heading={t("common.cta.heading")}
        lede={t("common.cta.lede")}
        buttons={[{ label: t("common.cta.button"), href: "/contact" }]}
      />
    </>
  );
}
