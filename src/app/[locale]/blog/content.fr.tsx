import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { ButtonLink } from "@/components/brand/Button";
import { CARD, CARD_HOVER, TextureBackdrop, section } from "@/components/content";
import { localizedBlogPosts } from "@/lib/blog-posts";
import type { Metadata } from "next";
import { PageSeo } from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const metadata = pageMetadata(locale, "/blog");
  return { ...metadata, alternates: { ...metadata.alternates, types: { "application/rss+xml": "https://trueaim.ai/feed.xml" } } };
}

const ARTICLE = cn(CARD, CARD_HOVER, "block h-full p-8");
const DATE = "mb-4 text-[12px] font-medium uppercase tracking-[0.14em] text-subtle";

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const posts = localizedBlogPosts(locale);
  // The featured article leads and is two cards wide; the others follow, newest first.
  const ordered = [...posts.filter((post) => post.featured), ...posts.filter((post) => !post.featured)];

  return (
    <>
      <PageSeo locale={locale} path="/blog" template="collection" />

      {/* A thin header: the title alone, then the articles three to a row. */}
      <section className={cn(section(), "relative pt-14 md:pt-24")}>
        {/* The texture of the Insurers hero, at half strength, behind the title and the first row. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-50">
          <TextureBackdrop texture={{ name: "circ", position: "50% 50%" }} />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <h1 className="font-display text-[34px] font-bold leading-[1.15] text-strong md:text-[46px]">Les dernières actualités de True Aim</h1>

          <div className="mt-10 grid grid-cols-1 gap-[29px] md:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {ordered.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className={cn(ARTICLE, post.featured && "md:col-span-2")}>
                {/* The read time sits bottom left and the link bottom right on every card. */}
                <article className="flex h-full flex-col">
                  <p className={DATE}>{post.featured ? `À la une · ${post.displayDate}` : post.displayDate}</p>
                  <h2
                    className={cn(
                      "font-display font-bold text-strong",
                      post.featured ? "mb-4 text-2xl md:text-[28px] md:leading-[1.25]" : "mb-3 text-lg line-clamp-3",
                    )}
                  >
                    {post.title}
                  </h2>

                  <p className={cn("mb-6 leading-relaxed text-body", post.featured ? "max-w-[70ch] line-clamp-3" : "text-sm line-clamp-3")}>{post.excerpt}</p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-subtle">
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {post.readTime}
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm text-link font-medium">
                      Lire l’article
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section data-theme="dark" className="bg-page-tint px-6 py-20 md:py-[120px]">
        <div className="mx-auto max-w-7xl">
          <BookOpen className="w-12 h-12 text-muted mb-6" strokeWidth={1.5} />
          <h2 className="font-display text-[30px] font-bold leading-[1.15] text-strong text-balance md:text-[40px] mb-4">
            Envie d’en savoir plus ?
          </h2>
          <p className="mt-6 max-w-[62ch] text-[18px] leading-[30px] text-body mb-8">
            Contactez-nous pour discuter de la façon dont l’IA auditable peut fonctionner dans votre organisation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <ButtonLink href="/contact" variant="primary" size="lg">
              Nous contacter
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="on-dark" size="lg">
              Voir les études de cas
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
