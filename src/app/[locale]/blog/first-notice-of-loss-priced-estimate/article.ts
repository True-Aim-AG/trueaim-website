import type { ArticleData } from "@/lib/seo/schema";
import { articleAuthor } from "@/data/authors";
import { blogPosts } from "@/lib/blog-posts";

const post = blogPosts.find((entry) => entry.slug === "first-notice-of-loss-priced-estimate")!;

/**
 * Schema data for this post, read by the page's JSON-LD graph (src/lib/seo/schema.ts).
 * Dates, author and sources describe what the article shows.
 */
export const article: ArticleData = {
  datePublished: post.publishedIso,
  author: articleAuthor("reuben-john", "Co-founder and CEO"),
  section: post.category,
  keywords: ["first notice of loss", "fnol", "property damage estimate", "AI damage assessment", "claims reserve"],
  wordCount: 950,
  citations: [
    {
      name: "True Aim, AI Damage Assessment & Reporting",
      url: "https://trueaim.ai/en/platform/ai-damage-assessment-and-reporting/",
    },
  ],
};
