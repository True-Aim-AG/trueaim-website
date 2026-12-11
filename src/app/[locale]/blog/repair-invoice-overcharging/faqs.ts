/**
 * The FAQ, in one place. `content.en.tsx` renders `answer` and `layout.tsx`
 * publishes it as FAQPage JSON-LD, so the visible answers and the
 * machine-readable ones are the same text.
 */
export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "How do insurers check repair invoices for overcharging?",
    answer:
      "Most check a small share by hand, through a desk audit or a loss adjuster, and approve invoices below a review threshold. With True Aim's Invoice Benchmarking, every line of every quote and invoice is compared with the market price range for that trade and region, and each line is marked in range, check or over the benchmark.",
  },
  {
    question: "Why does a claims audit miss overcharging on repair invoices?",
    answer:
      "Because checking every invoice by hand costs too much for frequent, low to mid value claims, the property trades mostly publish no price lists to check against, and handlers are measured on cycle time. So most invoices are approved below the audit threshold, where most overcharging sits.",
  },
  {
    question: "What kinds of overcharging appear most often on property repair invoices?",
    answer:
      "Three kinds: unit rates and labour priced above the local median for the trade, items on the final invoice that were never approved in the initial damage assessment, and quantities or duplicates, such as materials billed twice, overlapping labour hours or inflated surface measurements.",
  },
  {
    question: "Can repair quotes be checked before the work starts?",
    answer:
      "Yes. True Aim's Invoice Benchmarking compares the competing quotes for the same claim side by side before any repair starts, flags the lines outside the market range and recommends a provider with the reasons. A line questioned on a quote changes the job before it is done, rather than after it is invoiced.",
  },
];
