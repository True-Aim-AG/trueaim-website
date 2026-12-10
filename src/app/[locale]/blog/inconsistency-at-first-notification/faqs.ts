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
    question: "When is the best time to catch an inconsistency in an insurance claim?",
    answer:
      "At first notification, before anything is paid. At that point an inconsistency is a question the insurer can ask while the file is new and the facts are fresh. After payment, the same finding means recovering money from a supplier or a third party, which is slow, expensive and often fails.",
  },
  {
    question: "Does a flag mean the claim is fraudulent?",
    answer:
      "No. A flag shows what does not match, the documents and lines it comes from and why it matters, with an audit trail for every value. Most inconsistencies have an honest explanation, such as a typing error or a wrong VAT rate. True Aim never labels a claim as fraud; the claims team decides.",
  },
  {
    question: "What kinds of inconsistency can be checked in a claim?",
    answer:
      "The claim against the policy, the description against the evidence, quotes and invoices against each other, prices against the market for the trade and region and the supplier against its record, such as shared bank accounts or recent changes of bank details. True Aim runs these checks from first notification on, for property, motor and warranty claims.",
  },
  {
    question: "How does early flagging help honest customers?",
    answer:
      "When an inconsistency is raised at first notification, an honest customer or supplier can correct it quickly, for example by fixing a wrong VAT rate or a typing error, and the claim carries on without delay. Raised after payment, the same issue can turn into a recovery process that is slower and harder for everyone involved.",
  },
];
