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
    question: "What can an insurer know about a property claim at first notice of loss?",
    answer:
      "With True Aim's AI Damage Assessment & Reporting, the insurer can have three items at first notification: a line-by-line priced estimate with a cost range, a full scope of work listing the trades, their order and the estimated duration, and a list of the evidence that is missing or that a person must verify. The claims team reviews them and decides what happens next.",
  },
  {
    question: "Is a loss adjuster still needed after an AI damage assessment?",
    answer:
      "For some claims, yes. Rules that the insurer sets, on the amount and on confidence, decide which claims go to a loss adjuster or a site visit. The person who goes receives an organised case file and a short list of the items to verify, so site visits go where they change the answer. The claims team keeps every decision.",
  },
  {
    question: "How is a property damage estimate priced at first notice of loss?",
    answer:
      "Each line is priced against historical repair invoices for the same trade and region, from a benchmark that combines several insurers' data. That shows what the market pays in each region, not only what one insurer paid before. An insurer can add its own invoices, and the estimate then shows its own prices next to the market price.",
  },
  {
    question: "Can a priced estimate at first notice of loss inform the reserve?",
    answer:
      "Yes. The cost range gives a reasoned basis for the initial reserve at notification. It is an early, evidence-based range that the claims team owns, not an exact figure, a final valuation or a settlement value. It is refined as the contractors' quotes come in and the final price is verified on site.",
  },
];
