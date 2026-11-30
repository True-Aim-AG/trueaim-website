import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CARD, CARD_HOVER, SECTION, TextureBackdrop } from "@/components/content";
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
  /** The logo's height in the quiet row under the heading, set so every logo covers about the same area. */
  rowHeight: number;
};

const partners: Partner[] = [
  {
    slug: "yarowa",
    name: "Yarowa AG",
    logo: "/partners/yarowa.png",
    width: 978,
    height: 273,
    rowHeight: 24,
  },
  {
    slug: "innosuisse",
    name: "Innosuisse",
    logo: "/partners/innosuisse.webp",
    width: 720,
    height: 487,
    rowHeight: 50,
  },
  {
    slug: "zhaw",
    name: "ZHAW Zurich University of Applied Sciences",
    logo: "/partners/zhaw-logo.png",
    width: 288,
    height: 302,
    rowHeight: 44,
  },
  {
    slug: "nortonrosefulbright",
    name: "Norton Rose Fulbright",
    logo: "/awards/norton-rose-fulbright.svg",
    width: 380,
    height: 42,
    rowHeight: 15,
    translationKey: "nortonRoseFulbright",
  },
  {
    slug: "swissinsurtechhub",
    name: "Swiss InsurTech Hub",
    logo: "/partners/swiss-insurtech-hub.png",
    width: 376,
    height: 193,
    rowHeight: 46,
    translationKey: "swissInsurtechHub",
  },
  {
    slug: "fif",
    name: "FIF Portugal",
    logo: "/awards/fif-portugal.png",
    width: 518,
    height: 231,
    rowHeight: 38,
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

      {/* A centred header across the page, with the partners' logos as one quiet grey row. The cards below name each partner. */}
      <section className="relative overflow-hidden px-6 pb-14 pt-14 md:pb-20 md:pt-24">
        {/* The glass texture and crop of the Data Extraction hero. */}
        <TextureBackdrop texture={{ name: "glass", position: "72% 18%" }} />
        <div className="relative mx-auto max-w-7xl text-center">
          <h1 className="mx-auto max-w-[22ch] font-display text-[34px] font-bold leading-[1.15] text-strong text-balance md:text-[46px]">{t("subtitle")}</h1>
          <p className="mx-auto mt-6 max-w-[68ch] text-[18px] leading-[1.6] text-body md:text-[20px] md:leading-[1.5]">{t("intro")}</p>
          <ul aria-hidden className="mt-12 flex flex-wrap items-center justify-center gap-x-14 gap-y-8 md:mt-16">
            {partners.map((p) => (
              <li key={p.slug}>
                <Image src={p.logo} alt="" width={p.width} height={p.height} className="w-auto opacity-55 grayscale" style={{ height: p.rowHeight }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cn(SECTION, "pt-16 md:pt-24")}>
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
