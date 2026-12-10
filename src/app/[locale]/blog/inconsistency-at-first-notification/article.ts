import type { ArticleData } from "@/lib/seo/schema";
import { articleAuthor } from "@/data/authors";
import { blogPosts } from "@/lib/blog-posts";

const post = blogPosts.find((entry) => entry.slug === "inconsistency-at-first-notification")!;

/**
 * Schema data for this post, read by the page's JSON-LD graph (src/lib/seo/schema.ts).
 * Dates, author and sources describe what the article shows.
 */
export const article: ArticleData = {
  datePublished: post.publishedIso,
  author: articleAuthor("reuben-john", "Co-founder and CEO"),
  section: post.category,
  keywords: ["insurance claims fraud detection", "claim inconsistencies", "first notification", "claims integrity", "invoice checks"],
  wordCount: 900,
  citations: [
    {
      name: "ABI, Fraudsters target bigger payouts as insurers detect £1.34 billion of bogus claims, 6 October 2026",
      url: "https://www.abi.org.uk/media-hub/news-post/fraudsters-target-bigger-payouts-as-insurers-detect-134-billion-of-bogus-claims",
    },
  ],
};
