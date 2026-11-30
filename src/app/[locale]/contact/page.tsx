import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero, SECTION } from "@/components/content";
import { cn } from "@/lib/utils";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  return (
    <>
      <PageHero compact title={t("hero.title")} summary={t("hero.summary")} texture={{ name: "glass" }} />
      {/* The hero is text only, so its own space below the text is enough: the form follows closely. */}
      <section className={cn(SECTION, "pt-2 md:pt-4")}>
        <div className="mx-auto max-w-7xl">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
