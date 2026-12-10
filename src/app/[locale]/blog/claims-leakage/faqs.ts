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
    question: "What is claims leakage?",
    answer:
      "Claims leakage is the amount an insurer pays above what it owes on a claim. It has two sources: a payment the policy wording does not support, such as an excluded line or a limit that was not applied, and a payment above the fair cost of the work, such as a rate or quantity on an invoice above the market.",
  },
  {
    question: "How do insurers measure claims leakage?",
    answer:
      "Most measure it after payment, by checking a sample of closed files again against the wording and a price benchmark. A reliable measure needs a sample that represents the book, an independent check of the wording and a market price benchmark for each trade and region. The weakness is that the answer arrives months later.",
  },
  {
    question: "Where does leakage usually enter a property or motor claim?",
    answer:
      "At coverage and at price. Coverage leakage comes from excluded lines and limits or deductibles that are not applied. Price leakage comes from rates, quantities and items on quotes and invoices that sit above the market or outside the scope of work. On property and motor claims, price is usually the larger and less visible part.",
  },
  {
    question: "Why should leakage be read with the referral rate?",
    answer:
      "Because leakage can fall simply by sending more claims to a person, which moves the cost into handling time rather than removing it. Reading the two together shows whether the saving is real. The aim is lower leakage with a referral rate that stays the same or goes down.",
  },
];
