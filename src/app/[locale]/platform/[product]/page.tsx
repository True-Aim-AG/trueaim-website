import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { products, findProduct, type Product } from "@/data/products";
import { ProductTemplate } from "@/components/templates/ProductTemplate";
import {
  Callout,
  FeatureCards,
  FigureSection,
  KeyFacts,
  Points,
  SplitText,
  type FaqItem,
  type FeatureCard,
  type HeroTexture,
  type KeyFact,
  type Tone,
  type HeroButton,
} from "@/components/content";
import { ButtonLink } from "@/components/brand/Button";
import { CARD, section } from "@/components/content/surface";
import { cn } from "@/lib/utils";
import {
  CoverageGlassScene,
  DamageGlassScene,
  MandateGlassScene,
  PartiesGlassScene,
  HeroLoop,
  InvoiceGlassScene,
  LineBenchGlassScene,
  OtusGlassScene,
  RecordGlassScene,
  ScopeGlassScene,
  productIcons,
  type CoverageGlassData,
  type DamageGlassData,
  type FlowGlassData,
  type HeroLoopData,
  type InvoiceGlassData,
  type LineBenchGlassData,
  type OtusGlassData,
  type RecordGlassData,
  type RoutingGlassData,
  type ScopeGlassData,
} from "@/components/products";
import type { BrandIconName } from "@/components/brand/BrandIcon";
import { PageSeo } from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string; product: string }> };
type Translate = Awaited<ReturnType<typeof getTranslations<"productPages">>>;

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ product: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, product: slug } = await params;
  const product = findProduct(slug);
  if (!product) return {};
  return pageMetadata(locale, `/platform/${product.slug}`);
}

/** Brand icons for each page's cards, in the order of the copy. */
const icons: Record<string, BrandIconName[]> = {
  extractionKeys: ["ingestion", "structure", "structured-data", "traceability"],
  extractionSteps: ["ingestion", "extraction", "match", "structured-data"],
  extractionFeatures: ["quality", "match", "document", "data", "traceability", "learning-loop"],
  claimsFeatures: ["document", "quality", "decision", "logic", "traceability", "control"],
  invoiceKeys: ["document", "quality", "structure", "traceability"],
  invoiceFeatures: ["data", "structured-data", "match", "document", "control", "learning-loop"],
  otusFeatures: ["workflow", "process", "document", "decision", "learning-loop", "match", "extraction", "structure"],
  damageSteps: ["ingestion", "extraction", "process", "match"],
  damageFeatures: ["document", "human-review", "data", "workflow", "upload", "rules"],
};

/** The brand texture and crop behind each hero, as the prototype assigns them. */
const textures: Record<Product["key"], HeroTexture> = {
  dataExtraction: { name: "glass", position: "72% 18%" },
  claimsDecisioning: { name: "circ", position: "72% 18%" },
  invoiceBenchmarking: { name: "glass", position: "72% 18%" },
  damageReporting: { name: "circ", position: "12% 88%" },
  otus: { name: "glass", position: "12% 88%" },
};

/** Backgrounds alternate down each page; the links block takes the tone after the last section here, the FAQ the other. */
const nextTone: Record<Product["key"], Tone> = {
  dataExtraction: "white",
  claimsDecisioning: "tint",
  invoiceBenchmarking: "tint",
  damageReporting: "white",
  otus: "white",
};


function withIcons(items: Omit<FeatureCard, "icon">[], names: BrandIconName[]): FeatureCard[] {
  return items.map((item, index) => ({ ...item, icon: names[index] }));
}

function visual(product: Product, t: Translate) {
  const key = product.key;
  switch (key) {
    case "dataExtraction":
      return (
        <HeroLoop
          data={t.raw(`${key}.hero.scene`) as HeroLoopData}
          desktop={{
            src: "/media/data-extraction/hero-loop",
            poster: "/media/data-extraction/hero-poster.webp",
            width: 1620,
            height: 1350,
          }}
          phone={{
            src: "/media/data-extraction/hero-loop-phone",
            poster: "/media/data-extraction/hero-poster-phone.webp",
            width: 1080,
            height: 1260,
          }}
        />
      );
    case "claimsDecisioning":
      return <CoverageGlassScene data={t.raw(`${key}.hero.scene`) as CoverageGlassData} />;
    case "invoiceBenchmarking":
      return <InvoiceGlassScene data={t.raw(`${key}.hero.scene`) as InvoiceGlassData} />;
    case "damageReporting":
      return <DamageGlassScene data={t.raw(`${key}.hero.scene`) as DamageGlassData} />;
    case "otus":
      // Otus has no side-by-side hero: its scene runs across the page (see the default export).
      return null;
  }
}

function sections(product: Product, t: Translate, buttons: HeroButton[]) {
  const key = product.key;
  switch (key) {
    case "dataExtraction":
      return (
        <>
          <KeyFacts heading={t(`${key}.keys.heading`)} items={t.raw(`${key}.keys.items`) as KeyFact[]} icons={icons.extractionKeys} tone="white" />
          <SplitText
            heading={t(`${key}.locked.heading`)}
            paragraphs={t.raw(`${key}.locked.paragraphs`) as string[]}
            image={{ src: "/brand/3d/objects-01.webp", alt: t(`${key}.locked.imageAlt`), width: 560, height: 420 }}
            imageSide="left"
            align="right"
            tone="tint"
          />
          <FeatureCards
            heading={t(`${key}.steps.heading`)}
            columns={4}
            items={withIcons(t.raw(`${key}.steps.items`) as FeatureCard[], icons.extractionSteps)}
            tone="white"
          />
          <SplitText
            heading={t(`${key}.systems.heading`)}
            paragraphs={t.raw(`${key}.systems.paragraphs`) as string[]}
            image={{ src: "/brand/3d/lock.webp", alt: t(`${key}.systems.imageAlt`), width: 420, height: 420 }}
            tone="tint"
          />
          <FeatureCards
            heading={t(`${key}.features.heading`)}
            items={withIcons(t.raw(`${key}.features.items`) as FeatureCard[], icons.extractionFeatures)}
            tone="white"
          />
          <Callout text={t(`${key}.otus.text`)} link={{ href: "/platform/otus", label: t(`${key}.otus.link`) }} tone="tint" />
        </>
      );
    case "claimsDecisioning":
      return (
        <>
          <SplitText heading={t(`${key}.keys.heading`)} paragraphs={[]} image={{ src: "/brand/3d/target.webp", alt: t(`${key}.keys.heading`), width: 640, height: 640 }} imageSide="right" align="left" tone="white">
            <Points items={(t.raw(`${key}.keys.items`) as KeyFact[]).map((item) => ({ title: item.label, text: item.text }))} align="left" />
          </SplitText>
          <FeatureCards
            heading={t(`${key}.features.heading`)}
            items={withIcons(t.raw(`${key}.features.items`) as FeatureCard[], icons.claimsFeatures)}
            tone="tint"
          />
          <SplitText
            cap={t(`${key}.technology.cap`)}
            heading={t(`${key}.technology.heading`)}
            paragraphs={t.raw(`${key}.technology.paragraphs`) as string[]}
            image={{ src: "/brand/3d/render-04.webp", alt: t(`${key}.technology.imageAlt`), width: 560, height: 560 }}
            imageSide="left"
            align="right"
            tone="white"
          />
          <FigureSection heading={t(`${key}.flow.heading`)} tone="tint" wide>
            <PartiesGlassScene data={t.raw(`${key}.flow.scene`) as FlowGlassData} />
          </FigureSection>
          <SplitText heading={t(`${key}.routing.heading`)} paragraphs={[]} image={{ src: "/brand/3d/shield.webp", alt: t(`${key}.routing.heading`), width: 600, height: 600 }} imageSide="right" align="left" tone="white">
            <Points items={(t.raw(`${key}.routing.items`) as KeyFact[]).map((item) => ({ title: item.label, text: item.text }))} align="left" />
          </SplitText>
          <FigureSection id="decision-dossier" heading={t(`${key}.record.heading`)} tone="tint">
            <RecordGlassScene data={t.raw(`${key}.record.scene`) as RecordGlassData} />
          </FigureSection>
          <SplitText
            cap={t(`${key}.otus.cap`)}
            heading={t(`${key}.otus.heading`)}
            paragraphs={t.raw(`${key}.otus.paragraphs`) as string[]}
            image={{ src: "/brand/3d/symbol.webp", alt: t(`${key}.otus.imageAlt`), width: 420, height: 236 }}
            imageSide="left"
            align="right"
            link={{ href: "/platform/otus", label: t(`${key}.otus.link`) }}
            tone="white"
          />
        </>
      );
    case "invoiceBenchmarking":
      return (
        <>
          <KeyFacts heading={t(`${key}.keys.heading`)} items={t.raw(`${key}.keys.items`) as KeyFact[]} icons={icons.invoiceKeys} tone="white" />
          <SplitText
            heading={t(`${key}.unchecked.heading`)}
            paragraphs={t.raw(`${key}.unchecked.paragraphs`) as string[]}
            image={{ src: "/brand/3d/objects-01.webp", alt: t(`${key}.unchecked.imageAlt`), width: 560, height: 420 }}
            imageSide="left"
            align="right"
            tone="tint"
          />
          <FigureSection heading={t(`${key}.lineBench.heading`)} tone="white">
            <LineBenchGlassScene data={t.raw(`${key}.lineBench.scene`) as LineBenchGlassData} />
          </FigureSection>
          <SplitText
            cap={t(`${key}.benchmark.cap`)}
            heading={t(`${key}.benchmark.heading`)}
            paragraphs={t.raw(`${key}.benchmark.paragraphs`) as string[]}
            image={{ src: "/brand/3d/render-05.webp", alt: t(`${key}.benchmark.imageAlt`), width: 560, height: 560 }}
            tone="tint"
          />
          <FeatureCards
            heading={t(`${key}.features.heading`)}
            items={withIcons(t.raw(`${key}.features.items`) as FeatureCard[], icons.invoiceFeatures)}
            tone="white"
          />
        </>
      );
    case "damageReporting":
      return (
        <>
          <FeatureCards
            heading={t(`${key}.steps.heading`)}
            oneLine
            columns={4}
            items={withIcons(t.raw(`${key}.steps.items`) as FeatureCard[], icons.damageSteps)}
            tone="white"
          />
          <FigureSection heading={t(`${key}.scope.heading`)} tone="tint" oneLine>
            <ScopeGlassScene data={t.raw(`${key}.scope.scene`) as ScopeGlassData} />
          </FigureSection>
          <FigureSection heading={t(`${key}.routing.heading`)} tone="white" wide>
            <MandateGlassScene data={t.raw(`${key}.routing.scene`) as RoutingGlassData} />
          </FigureSection>
          <FeatureCards
            heading={t(`${key}.features.heading`)}
            items={withIcons(t.raw(`${key}.features.items`) as FeatureCard[], icons.damageFeatures)}
            tone="tint"
          />
        </>
      );
    case "otus":
      return (
        <>
          <section className={section("white")}>
            <div className="mx-auto max-w-7xl">
              <div className="text-center">
                <h1 className="font-display text-[30px] font-bold leading-[1.15] text-strong text-balance md:whitespace-nowrap md:text-[40px]">{t(`${key}.hero.title`)}</h1>
                <p className="mx-auto mt-6 max-w-[70ch] text-[18px] leading-[30px] text-body">{t(`${key}.hero.summary`)}</p>
              </div>
              <ul className="mx-auto mt-14 grid max-w-5xl gap-[29px] md:grid-cols-3">
                {(t.raw(`${key}.keys.items`) as KeyFact[]).map((item) => (
                  <li key={item.label} className={cn(CARD, "p-7")}>
                    <p className="font-display text-[19px] font-semibold leading-[1.3] text-strong">{item.label}</p>
                    <p className="mt-1 text-[16px] leading-[1.55] text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-12 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
                {buttons.map((button, index) => (
                  <ButtonLink key={button.href} href={button.href} variant={index === 0 ? "primary" : "secondary"} size="lg">
                    {button.label}
                  </ButtonLink>
                ))}
              </div>
            </div>
          </section>
          <FeatureCards
            heading={t(`${key}.features.heading`)}
            columns={4}
            items={withIcons(t.raw(`${key}.features.items`) as FeatureCard[], icons.otusFeatures)}
            tone="tint"
          />
        </>
      );
  }
}

export default async function ProductPage({ params }: Props) {
  const { locale, product: slug } = await params;
  setRequestLocale(locale);
  const product = findProduct(slug);
  if (!product) notFound();
  const t = await getTranslations({ locale, namespace: "productPages" });
  const key = product.key;
  const faqs = t.raw(`${key}.faq`) as FaqItem[];
  const faqHeading = t.has(`${key}.faqHeading`) ? t(`${key}.faqHeading`) : t("common.faqHeading");

  const related = products
    .filter((other) => other.slug !== product.slug)
    .map((other) => ({
      title: t(`${other.key}.name`),
      description: t(`${other.key}.tagline`),
      href: `/${locale}/platform/${other.slug}/`,
      icon: productIcons[other.key],
    }));

  // Hero buttons as the prototype sets them: the estimator only where the page is about the coverage check.
  const buttons =
    key === "claimsDecisioning"
      ? [
          { label: t("common.ctaDemo"), href: "/contact" },
          { label: t("common.ctaEstimate"), href: "/impact-estimator" },
        ]
      : key === "otus"
        ? [
            { label: t("common.ctaDemo"), href: "/contact" },
            { label: t(`${key}.cta.buttonClaims`), href: "/platform/automated-coverage-check" },
          ]
        : [{ label: t("common.ctaDemo"), href: "/contact" }];

  const ctaButtons =
    key === "claimsDecisioning"
      ? [
          { label: t(`${key}.cta.buttonDemo`), href: "/contact" },
          { label: t(`${key}.cta.buttonEstimate`), href: "/impact-estimator" },
        ]
      : [{ label: t(`${key}.cta.buttonDemo`), href: "/contact" }];

  return (
    <>
      <PageSeo locale={locale} path={`/platform/${product.slug}`} template="product" faqs={faqs} />
      <ProductTemplate
        hero={{
          title: t(`${key}.hero.title`),
          summary: t(`${key}.hero.summary`),
          buttons,
          visual: visual(product, t),
          visualWidth: 620,
          texture: textures[key],
        }}
        heroSlot={
          key === "otus" ? (
            <section>
              <OtusGlassScene data={t.raw(`${key}.hero.scene`) as OtusGlassData} bleed />
            </section>
          ) : undefined
        }
        faq={{ heading: faqHeading, items: faqs }}
        related={{ heading: t("common.relatedHeading"), links: related }}
        cta={{ heading: t(`${key}.cta.heading`), lede: t(`${key}.cta.lede`), buttons: ctaButtons }}
        nextTone={nextTone[key]}
      >
        {sections(product, t, buttons)}
      </ProductTemplate>
    </>
  );
}
