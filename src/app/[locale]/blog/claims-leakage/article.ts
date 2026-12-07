import type { ArticleData } from "@/lib/seo/schema";
import { articleAuthor } from "@/data/authors";
import { blogPosts } from "@/lib/blog-posts";

const post = blogPosts.find((entry) => entry.slug === "claims-leakage")!;

/**
 * Schema data for this post, read by the page's JSON-LD graph (src/lib/seo/schema.ts).
 * Dates, author and sources describe what the article shows.
 */
export const article: ArticleData = {
  datePublished: post.publishedIso,
  author: articleAuthor("reuben-john", "Co-founder and CEO"),
  section: post.category,
  keywords: ["claims leakage", "insurance claims leakage", "measure claims leakage", "invoice benchmarking", "claims cost control"],
  wordCount: 900,
  citations: [
    {
      name: "True Aim, Automated Coverage Check",
      url: "https://trueaim.ai/en/platform/automated-coverage-check/",
    },
    {
      name: "True Aim, Invoice Benchmarking",
      url: "https://trueaim.ai/en/platform/invoice-benchmarking/",
    },
  ],
};
