import Image from "next/image";
import { ArrowRight, Linkedin } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BadgeRow, CARD, CARD_HOVER, CtaBand, ExperienceMarquee, type ExperienceLogo, PageHero, SECTION, SECTION_LILAC, SectionHead } from "@/components/content";
import { cn } from "@/lib/utils";

const team = ["reuben", "frederic", "rolf", "arnaud", "alin", "kai", "henrique"] as const;

// Photo and LinkedIn profile where True Aim has them; the card shows initials otherwise.
const teamMeta: Record<(typeof team)[number], { image?: string; linkedin?: string }> = {
  reuben: { image: "/team/reuben-john.webp", linkedin: "https://www.linkedin.com/in/reubenj/" },
  frederic: { image: "/team/frederic-brunner.webp", linkedin: "https://www.linkedin.com/in/frdbrunner/" },
  rolf: { image: "/team/rolf-schafroth.webp", linkedin: "https://www.linkedin.com/in/rolfschafroth/" },
  alin: { image: "/team/alin-koppandi.webp", linkedin: "https://www.linkedin.com/in/alinkoppandi/" },
  kai: { image: "/team/kai-praschma.webp", linkedin: "https://www.linkedin.com/in/kai-praschma/" },
  henrique: { image: "/team/henrique-ferreira.webp", linkedin: "https://www.linkedin.com/in/henriquemf213" },
  arnaud: { image: "/team/arnaud-terville.webp", linkedin: "https://www.linkedin.com/in/arnaudterville/" },
};

type Adviser = "claudio" | "ivo" | "christoph" | "maxence" | "dave" | "kevin" | "eric" | "dandolo" | "lukas";

// Two subsections, each in rows: Insurance is three over two with the lower two centred, Technology and Growth is one row of four.
const adviserGroups: { key: "insurance" | "techGrowth"; rows: Adviser[][] }[] = [
  { key: "insurance", rows: [["claudio", "ivo", "christoph"], ["maxence", "dave"]] },
  { key: "techGrowth", rows: [["kevin", "eric", "dandolo", "lukas"]] },
];

const adviserMeta: Record<Adviser, { image?: string; linkedin?: string }> = {
  claudio: { image: "/team/claudio.png", linkedin: "https://www.linkedin.com/in/claudio-g-48073a/" },
  kevin: { image: "/team/kevin-sartori.webp", linkedin: "https://www.linkedin.com/in/sartorikevin/" },
  dave: { image: "/team/dave.png", linkedin: "https://www.linkedin.com/in/dave-stoll-07905967/" },
  lukas: { image: "/team/lukas-lichtensteiger.webp", linkedin: "https://www.linkedin.com/in/lukas-lichtensteiger-7b348a8/" },
  eric: { image: "/team/eric.png", linkedin: "https://www.linkedin.com/in/ericzielinski/" },
  dandolo: { image: "/team/dandolo-flumini.jpg", linkedin: "https://www.linkedin.com/in/dandolo-flumini-a7971157/" },
  ivo: { image: "/team/ivo-furrer.webp", linkedin: "https://www.linkedin.com/in/ivo-furrer-41511242/" },
  christoph: { image: "/team/christoph-nabholz.webp", linkedin: "https://www.linkedin.com/in/christophnabholz/" },
  maxence: { image: "/team/maxence-bizien.webp", linkedin: "https://www.linkedin.com/in/maxence-bizien-a53b177/" },
};

// Where the team and the advisers have worked and studied. Each logo is one
// tone on a clear background, 200px high; the names are the same in every language.
const experience = (name: string, alt: string, width: number, renderHeight: number): ExperienceLogo => ({
  src: `/experience/${name}.webp`,
  alt,
  width,
  height: 200,
  renderHeight,
});

// Three rows that run in alternating directions: seven logos, then six, then seven.
const experienceRows: { direction: "left" | "right"; logos: ExperienceLogo[] }[] = [
  {
    direction: "right",
    logos: [
      experience("apple", "Apple", 163, 40),
      experience("harvard", "Harvard University", 796, 34),
      experience("mckinsey", "McKinsey & Company", 1817, 20),
      experience("axa", "AXA", 200, 40),
      experience("zurich", "Zurich Insurance", 866, 34),
      experience("adobe", "Adobe", 758, 32),
      experience("swiss-re", "Swiss Re", 850, 32),
    ],
  },
  {
    direction: "left",
    logos: [
      experience("accenture", "Accenture", 759, 34),
      experience("bcg", "Boston Consulting Group", 491, 40),
      experience("eth-zurich", "ETH Zurich", 1206, 26),
      experience("bain", "Bain & Company", 1818, 20),
      experience("wharton", "Wharton School", 792, 34),
      experience("uc-berkeley", "UC Berkeley", 650, 36),
    ],
  },
  {
    direction: "right",
    logos: [
      experience("swiss-life", "Swiss Life", 287, 44),
      experience("helvetia-baloise", "Helvetia Baloise", 852, 32),
      experience("guidewire", "Guidewire", 1267, 26),
      experience("solera", "Solera", 1639, 22),
      experience("quantexa", "Quantexa", 1285, 26),
      experience("tractable", "Tractable", 1178, 26),
      experience("groupon", "Groupon", 1269, 22),
    ],
  },
];

// Yarowa first: the hero names it as the company True Aim was spun out of.
const partners = ["yarowa", "zhaw", "innosuisse", "swissInsurtechHub"] as const;

const partnerMeta: Record<(typeof partners)[number], { image: string; width: number; height: number; link: string }> = {
  yarowa: { image: "/partners/yarowa.png", width: 978, height: 273, link: "/partners/yarowa" },
  zhaw: { image: "/partners/zhaw.webp", width: 160, height: 168, link: "/partners/zhaw" },
  innosuisse: { image: "/partners/innosuisse.webp", width: 720, height: 487, link: "/partners/innosuisse" },
  swissInsurtechHub: { image: "/partners/swiss-insurtech-hub.png", width: 376, height: 193, link: "/partners/swissinsurtechhub" },
};

const awards = ["insurathon", "fif", "ikn", "swissInnovation", "leuchtturm"] as const;

const awardMeta: Record<(typeof awards)[number], { image: string; width: number; height: number; renderHeight: number; darkPlate?: boolean }> = {
  insurathon: { image: "/awards/norton-rose-fulbright.svg", width: 380, height: 42, renderHeight: 30 },
  fif: { image: "/awards/fif-portugal.png", width: 518, height: 231, renderHeight: 56 },
  swissInnovation: { image: "/awards/swiss-innovation.png", width: 171, height: 169, renderHeight: 72 },
  leuchtturm: { image: "/awards/digitaler-leuchtturm.png", width: 198, height: 132, renderHeight: 56 },
  ikn: { image: "/awards/ikn-italy.png", width: 167, height: 151, renderHeight: 72 },
};

/**
 * How each photo sits in its round frame, in percent of the frame: the photo's
 * width and the offset of its top left corner. The values come from the place
 * and size of the face in each photo, so every face is about the same size
 * and in the middle of its circle. A photo is never shown smaller than the
 * frame, so a face that fills its photo stays as large as it is.
 */
const FRAMES: Record<string, { width: number; left: number; top: number }> = {
  "/team/alin-koppandi.webp": { width: 178.7, left: -40.6, top: -18.5 },
  "/team/arnaud-terville.webp": { width: 108.2, left: -2.7, top: 0.0 },
  "/team/christoph-nabholz.webp": { width: 100.0, left: 0.0, top: 0.0 },
  "/team/claudio.png": { width: 140.1, left: -5.8, top: -3.7 },
  "/team/dandolo-flumini.jpg": { width: 100.0, left: 0.0, top: 0.0 },
  "/team/dave.png": { width: 100.0, left: 0.0, top: -0.8 },
  "/team/eric.png": { width: 100.0, left: 0.0, top: -5.3 },
  "/team/frederic-brunner.webp": { width: 120.4, left: -9.2, top: -29.5 },
  "/team/henrique-ferreira.webp": { width: 161.5, left: -34.0, top: -26.2 },
  "/team/ivo-furrer.webp": { width: 100.0, left: 0.0, top: 0.0 },
  "/team/kai-praschma.webp": { width: 157.7, left: -26.4, top: -13.4 },
  "/team/kevin-sartori.webp": { width: 140.0, left: -16.0, top: -4.2 },
  "/team/lukas-lichtensteiger.webp": { width: 150.1, left: -22.9, top: -0.9 },
  "/team/maxence-bizien.webp": { width: 120.0, left: -11.2, top: -8.8 },
  "/team/reuben-john.webp": { width: 185.2, left: -42.1, top: -11.4 },
  "/team/rolf-schafroth.webp": { width: 100.0, left: 0.0, top: 0.0 },
};

/** A photo, or the initials on a lilac disc where there is no photo yet. */
function Portrait({ src, name }: { src?: string; name: string }) {
  if (src) {
    const frame = FRAMES[src] ?? { width: 100, left: 0, top: 0 };
    return (
      <div className="relative h-24 w-24 overflow-hidden rounded-full bg-lilac">
        <Image
          src={src}
          alt={name}
          width={192}
          height={192}
          className="absolute h-auto max-w-none grayscale"
          style={{ width: `${frame.width}%`, left: `${frame.left}%`, top: `${frame.top}%` }}
        />
      </div>
    );
  }
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
  return (
    <div aria-hidden="true" className="grid h-24 w-24 place-items-center rounded-full bg-lilac font-display text-[28px] font-semibold text-ta-blue-700">
      {initials}
    </div>
  );
}

const PERSON = cn(CARD, "flex h-full flex-col gap-2.5 p-7");
// A line break in the copy is kept, so a row of titles can break the same way.
const ROLE = "whitespace-pre-line text-[12px] font-medium uppercase tracking-[0.1em] text-accent";
const NAME = "font-display text-[20px] font-semibold leading-[1.3] text-strong";
// Seven people: four over three, the lower three centred under the four.
const GRID = "grid auto-rows-fr grid-cols-1 gap-[29px] md:grid-cols-2 lg:grid-cols-8";
const ADVISER_GRID = "grid auto-rows-fr grid-cols-1 gap-[29px] md:grid-cols-2";
// A row of advisers by its length; a row of two stands centred under a row of three.
const ADVISER_ROW: Record<number, string> = { 4: "lg:grid-cols-4", 3: "lg:grid-cols-3", 2: "lg:mx-auto lg:w-[calc((200%-29px)/3)]" };
const GROUP_HEADING = "mb-6 font-display text-[22px] font-semibold leading-[1.3] text-strong";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("company");

  return (
    <>
      <PageHero
        title={t("hero.title")}
        summary={t("hero.p1")}
        texture={{ name: "circ" }}
        wideCopy
        visual={
          <Image
            src="/brand/3d/symbol.webp"
            alt={t("hero.imageAlt")}
            width={420}
            height={236}
            className="mx-auto h-auto w-full max-w-[420px] drop-shadow-[0_30px_40px_rgba(44,43,42,.22)]"
            priority
          />
        }
      >
        <div className="mt-5 max-w-[78ch] space-y-5 text-[18px] leading-[1.6] text-body md:text-[20px] md:leading-[1.5]">
          <p>{t("hero.p2")}</p>
          <p className="font-semibold text-strong">{t("hero.p3")}</p>
          <p>{t("hero.p4")}</p>
          <p>{t("hero.p5")}</p>
        </div>
      </PageHero>

      {/* Sections alternate: white, lilac, white, lilac. */}

      {/* Mission. Every heading on this page has the site's section gap above it, also the headings inside the team section. */}
      <section className={SECTION}>
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-[70ch] text-center">
            <h2 className="font-display text-[30px] font-bold leading-[1.15] text-accent md:text-[40px]">{t("mission.label")}</h2>
            <blockquote className="mt-6">
              <p className="font-display text-[24px] font-semibold italic leading-[1.35] text-strong text-balance md:text-[30px]">
                <span className="text-accent">&ldquo;</span>
                {t("mission.text")}
                <span className="text-accent">&rdquo;</span>
              </p>
              <footer className="mt-6 text-[16px] font-medium text-muted">{t("mission.attribution")}</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Team and advisers */}
      <section id="team" className={SECTION_LILAC}>
        <div className="mx-auto max-w-7xl">
          <SectionHead heading={t("team.heading")} className="mb-10" />
          <ul className={GRID}>
            {team.map((key, index) => {
              const name = t(`team.members.${key}.name`);
              const meta = teamMeta[key];
              return (
                <li key={key} className={cn(PERSON, "lg:col-span-2", index === 4 && "lg:col-start-2")}>
                  <Portrait src={meta.image} name={name} />
                  <h3 className={cn(NAME, "mt-2")}>{name}</h3>
                  <p className={ROLE}>{t(`team.members.${key}.title`)}</p>
                  <p className="text-[15px] leading-[1.55] text-muted">{t(`team.members.${key}.bio`)}</p>
                  {meta.linkedin && (
                    <a
                      href={meta.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent hover:underline"
                    >
                      <Linkedin strokeWidth={1.5} className="h-4 w-4" />
                      {t("team.linkedin")}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <SectionHead heading={t("advisers.heading")} className="mb-10 mt-24 md:mt-[160px]" />
          {adviserGroups.map((group, index) => (
            <div key={group.key} className={cn(index > 0 && "mt-14")}>
              <h3 className={GROUP_HEADING}>{t(`advisers.groups.${group.key}`)}</h3>
              {group.rows.map((row, rowIndex) => (
              <ul key={row[0]} className={cn(ADVISER_GRID, ADVISER_ROW[row.length], rowIndex > 0 && "mt-[29px]")}>
                {row.map((key) => {
                  const name = t(`advisers.members.${key}.name`);
                  const meta = adviserMeta[key];
                  return (
                    <li key={key} className={PERSON}>
                      <Portrait src={meta.image} name={name} />
                      <h4 className={cn(NAME, "mt-2")}>{name}</h4>
                      <p className={ROLE}>{t(`advisers.members.${key}.title`)}</p>
                      <p className="text-[15px] leading-[1.55] text-muted">{t(`advisers.members.${key}.bio`)}</p>
                      {meta.linkedin && (
                        <a
                          href={meta.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent hover:underline"
                        >
                          <Linkedin strokeWidth={1.5} className="h-4 w-4" />
                          {t("team.linkedin")}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
              ))}
            </div>
          ))}

          {/* The logo rows sit midway between their heading and the Partners heading (measured on the visible text and logos, not the boxes). */}
          <SectionHead heading={t("experience.heading")} className="mt-24 mb-[77px] md:mt-[160px] md:mb-[102px]" />
          <ExperienceMarquee rows={experienceRows} labels={{ pause: t("experience.pause"), play: t("experience.play") }} />
        </div>
      </section>

      {/* Partners */}
      <section className={SECTION}>
        <div className="mx-auto max-w-7xl">
          <SectionHead heading={t("partners.heading")} className="mb-10" />
          <ul className="grid grid-cols-1 gap-[29px] md:grid-cols-2 lg:grid-cols-4">
            {partners.map((key) => {
              const meta = partnerMeta[key];
              return (
                <li key={key}>
                  <Link href={meta.link} className={cn(CARD, CARD_HOVER, "flex h-full flex-col gap-4 p-8")}>
                    <Image
                      src={meta.image}
                      alt={t(`partners.items.${key}.name`)}
                      width={meta.width}
                      height={meta.height}
                      className="h-11 w-auto max-w-[180px] self-start object-contain object-left"
                    />
                    <h3 className={NAME}>{t(`partners.items.${key}.name`)}</h3>
                    <p className="text-[15px] leading-[1.55] text-muted">{t(`partners.items.${key}.description`)}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent">
                      {t(`partners.items.${key}.more`)}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <BadgeRow
        heading={t("awards.heading")}
        lilac
        threeTwo
        items={awards.map((key) => {
          const meta = awardMeta[key];
          return {
            image: { src: meta.image, alt: t(`awards.items.${key}.alt`), width: meta.width, height: meta.height },
            renderHeight: meta.renderHeight,
            darkPlate: meta.darkPlate,
            caption: t("awards.winner"),
            title: t(`awards.items.${key}.title`),
            text: t(`awards.items.${key}.body`),
          };
        })}
      />

      <CtaBand heading={t("cta.heading")} lede={t("cta.description")} buttons={[{ label: t("cta.button"), href: "/contact" }]} />
    </>
  );
}
