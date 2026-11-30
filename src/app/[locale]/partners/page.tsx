import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CARD, CARD_HOVER, PageHero, SECTION } from "@/components/content";
import { PartnersGlassScene } from "@/components/products/scenes/HubGlassScenes";
import { PageSeo } from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

type Partner = {
  slug: string;
  name: string;
  logo: string;
  width: number;
  height: number;
  translationKey?: string;
};

const partners: Partner[] = [
  {
    slug: "yarowa",
    name: "Yarowa AG",
    logo: "/partners/yarowa.png",
    width: 978,
    height: 273,
  },
  {
    slug: "innosuisse",
    name: "Innosuisse",
    logo: "/partners/innosuisse.webp",
    width: 720,
    height: 487,
  },
  {
    slug: "zhaw",
    name: "ZHAW Zurich University of Applied Sciences",
    logo: "/partners/zhaw-logo.png",
    width: 288,
    height: 302,
  },
  {
    slug: "nortonrosefulbright",
    name: "Norton Rose Fulbright",
    logo: "/awards/norton-rose-fulbright.svg",
    width: 380,
    height: 42,
    translationKey: "nortonRoseFulbright",
  },
  {
    slug: "swissinsurtechhub",
    name: "Swiss InsurTech Hub",
    logo: "/partners/swiss-insurtech-hub.png",
    width: 376,
    height: 193,
    translationKey: "swissInsurtechHub",
  },
  {
    slug: "fif",
    name: "FIF Portugal",
    logo: "/awards/fif-portugal.png",
    width: 518,
    height: 231,
  },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/partners");
}

export default async function PartnersHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("partners.hub");

  return (
    <>
      <PageSeo locale={locale} path="/partners" template="collection" />

      <PageHero
        eyebrow={t("title")}
        title={t("subtitle")}
        summary={t("intro")}
        texture={{ name: "circ", position: "72% 18%" }}
        visualWidth={620}
        visual={
          <PartnersGlassScene
            alt={t("heroAlt")}
            home={{ name: "True Aim", src: "/brand/logo/logo-horizontal-dark.svg", width: 300, height: 72 }}
            partners={partners.map((p) => ({ name: p.name, src: p.logo, width: p.width, height: p.height }))}
          />
        }
      />

      <section className={SECTION}>
        <div className="mx-auto max-w-7xl">
          <ul className="grid grid-cols-1 gap-[29px] md:grid-cols-2 lg:grid-cols-6">
            {partners.map((p) => {
              const key = p.translationKey ?? p.slug;
              return (
                <li key={p.slug} className="lg:col-span-2">
                  <Link href={`/partners/${p.slug}`} className={cn(CARD, CARD_HOVER, "flex h-full flex-col gap-4 p-8")}>
                    <Image
                      src={p.logo}
                      alt={`${p.name} logo`}
                      width={p.width}
                      height={p.height}
                      className="h-11 w-auto max-w-[180px] self-start object-contain object-left"
                    />
                    <h2 className="font-display text-[20px] font-semibold leading-[1.3] tracking-[0.01em] text-strong">{p.name}</h2>
                    <p className="text-[15px] leading-[1.55] text-muted">{t(`${key}.tagline`)}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent">
                      {t("viewPartner")}
                      <ArrowRight strokeWidth={1.5} className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
