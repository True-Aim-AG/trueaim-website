import type { ArticleData } from "@/lib/seo/schema";
import { articleAuthor } from "@/data/authors";
import { blogPosts } from "@/lib/blog-posts";

const post = blogPosts.find((entry) => entry.slug === "repair-invoice-overcharging")!;

/**
 * Schema data for this post, read by the page's JSON-LD graph (src/lib/seo/schema.ts).
 * Dates, author and sources describe what the article shows.
 */
export const article: ArticleData = {
  datePublished: post.publishedIso,
  author: articleAuthor("arnaud-terville", "Sales Director"),
  section: post.category,
  keywords: ["claims audit", "repair invoice overcharging", "invoice benchmarking", "property claims", "supplier management"],
  wordCount: 850,
  citations: [
    {
      name: "True Aim, Invoice Benchmarking",
      url: "https://trueaim.ai/en/platform/invoice-benchmarking/",
    },
  ],
};
