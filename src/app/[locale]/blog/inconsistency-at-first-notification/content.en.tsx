import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MotionDiv } from "@/components/ui/MotionDiv";
import { ArrowLeft, ArrowRight, Clock, User } from "lucide-react";
import { FaqBlock, TextureBackdrop } from "@/components/content";
import { faqs } from "./faqs";

const ease = [0.4, 0, 0.2, 1] as const;

const fadeIn = {
  initial: { opacity: 0, y: 20 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true } as const,
  transition: { duration: 0.6, ease } as const,
};

// Short labels for the "On this page" panel; the H2s carry the full headings.
const sections: { id: string; heading: string }[] = [
  { id: "scale", heading: "The scale of the problem" },
  { id: "what-can-be-found", heading: "Which inconsistencies can be found" },
  { id: "how-a-flag-is-shown", heading: "How a flag is shown" },
  { id: "why-earlier-is-cheaper", heading: "Why earlier is cheaper" },
  { id: "what-it-does-not-do", heading: "What these checks do not do" },
  { id: "faq", heading: "Frequently asked questions" },
];

const h2 = "font-display text-[28px] md:text-[32px] font-bold text-strong mt-14 mb-4 scroll-mt-24";
const p = "text-body leading-[1.6] mb-5";
const inlineLink = "text-link underline hover:text-accent";

export default async function InconsistencyAtFirstNotificationBlogPost({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden lg:flex lg:min-h-[560px] lg:items-center border-b border-hairline bg-page-tint">
        <TextureBackdrop texture={{ name: "circ", position: "88% 78%" }} />

        <div className="relative w-full max-w-5xl mx-auto px-6 pt-20 md:pt-28 pb-16">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            {/* Breadcrumb */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors mb-8"
            >
              <ArrowLeft aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />
              All Articles
            </Link>

            {/* Title */}
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-strong mb-6 leading-tight">
              Why inconsistency is cheaper to catch at first notification than after a claim is paid
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted">
              <div className="flex items-center gap-2">
                <User aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />
                <span>
                  By{" "}
                  <Link href="/authors/reuben-john" rel="author" className="text-body underline hover:text-accent">
                    Reuben John
                  </Link>
                  , Co-founder and CEO, True Aim
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />
                5 min read
              </div>
              <Link href="/authors/reuben-john" className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                About the author
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-12">
            {/* Main Content */}
            <article className="min-w-0 max-w-3xl space-y-12">
              {/* Introduction */}
              <MotionDiv {...fadeIn}>
                <div className="border-l-2 border-ta-blue pl-6">
                  <p className="text-body-lg text-strong">
                    At first notification, an inconsistency in a claim is a question. After payment, the same inconsistency is a recovery case. The finding is identical. What changes is the cost of acting on it.
                  </p>
                </div>
              </MotionDiv>

              <MotionDiv {...fadeIn}>
                <p className="text-body leading-[1.6]">
                  This article sets out which inconsistencies can be found at the start of a claim, how they are shown to the claims team and why finding them early costs less for everyone, including the honest customer.
                </p>
              </MotionDiv>

              {/* The scale of the problem */}
              <MotionDiv {...fadeIn}>
                <h2 id="scale" className={h2}>
                  The scale of the problem
                </h2>

                <p className={p}>
                  UK insurers detected £1.34 billion of fraudulent claims in 2025, up 14% on the £1.18 billion detected in 2024. Motor accounted for 55% of detected cases (Source: <a href="https://www.abi.org.uk/media-hub/news-post/fraudsters-target-bigger-payouts-as-insurers-detect-134-billion-of-bogus-claims" className={inlineLink} rel="noopener noreferrer" target="_blank">ABI, Fraudsters target bigger payouts as insurers detect £1.34 billion of bogus claims, 6 October 2026</a>).
                </p>

                <p className="text-body leading-[1.6]">
                  Those are detected cases. Most inconsistencies in a claim have an honest explanation, such as a typing error or a wrong VAT rate. The task is to find inconsistencies early, then let the claims team decide which ones matter.
                </p>
              </MotionDiv>
              {/* Which inconsistencies can be found */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-can-be-found" className={h2}>
                  Which inconsistencies can be found, from first notification on?
                </h2>

                <p className={p}>
                  True Aim compares five sets of information, starting at first notification and again as quotes and invoices arrive:
                </p>

                <ul className="space-y-3 text-body leading-[1.6] mb-5">
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">The claim with the policy:</strong> work dated before the loss, late notification and lines the wording excludes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">The description with the evidence:</strong> invoiced materials or parts that the damage photographs do not show.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">Quotes and invoices with each other:</strong> scope that grows between the quote and the final invoice, duplicate or near-duplicate invoices and arithmetic errors.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">Prices with the market:</strong> lines above the benchmark for the trade and region, labour above the contract rate, the wrong VAT rate and price spikes after a large event such as a hailstorm.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">The supplier with its record:</strong> suppliers that share a bank account, recent changes of bank details, VAT or register problems and travel from far away to the claim site.</span>
                  </li>
                </ul>

                <p className="text-body leading-[1.6]">
                  It reads the document types a claim brings: claim forms, quotes and estimates, invoices, reports, damage photographs, emails and correspondence, typed, scanned or handwritten. This works today on property, motor and warranty claims. The reading itself is done by <Link href="/platform/data-extraction" className={inlineLink}>Data Extraction</Link>, and the check of each line against the wording by <Link href="/platform/automated-coverage-check" className={inlineLink}>Automated Coverage Check</Link>.
                </p>
              </MotionDiv>
              {/* How a flag is shown */}
              <MotionDiv {...fadeIn}>
                <h2 id="how-a-flag-is-shown" className={h2}>
                  How a flag is shown to the claims team
                </h2>

                <p className={p}>
                  Each flag shows three things: what does not match, the documents and lines it comes from and why it matters. Each flag also has an audit trail that shows where every value came from, so a reviewer can check it against the original page.
                </p>

                <p className="text-body leading-[1.6]">
                  True Aim never labels a claim as fraud. It flags the inconsistency for review, and the claims team decides what it means. That is a deliberate line. A flag is a reason to ask a question, not a finding about a customer or a supplier.
                </p>
              </MotionDiv>
              {/* Why earlier is cheaper */}
              <MotionDiv {...fadeIn}>
                <h2 id="why-earlier-is-cheaper" className={h2}>
                  Why first notification is cheaper than after payment
                </h2>

                <p className={p}>
                  <strong className="text-strong">Before payment, the insurer asks a question.</strong> After payment, it has to recover money from a supplier or a third party. Recovery is slow and expensive, and it often fails.
                </p>

                <p className={p}>
                  <strong className="text-strong">An early flag costs less to investigate.</strong> The file is new and the facts are fresh.
                </p>

                <p className={p}>
                  <strong className="text-strong">Honest customers are not held up.</strong> Asked early, an honest customer or supplier can correct a wrong VAT rate or a typing error quickly, and the claim carries on without delay.
                </p>

                <p className={p}>
                  <strong className="text-strong">Patterns appear over time.</strong> The same data shows which suppliers are outliers and where prices rise, for example after a hailstorm. That helps the team decide where to look next, without treating any single claim as suspect.
                </p>

                <blockquote className="border-l-2 border-ta-blue pl-6">
                  <p className="text-body-lg text-strong">
                    &ldquo;At first notification, an inconsistency is a question. After payment, it is a recovery case. The same finding costs a phone call on day one and a legal file six months later,&rdquo; says Reuben John, Co-founder and CEO of True Aim.
                  </p>
                </blockquote>
              </MotionDiv>
              {/* What these checks do not do */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-it-does-not-do" className={h2}>
                  What these checks do not do
                </h2>

                <p className={p}>
                  Insurance claims fraud detection is often described as a score or a verdict. These checks give neither. They do not label a claim, a customer or a supplier, and they do not decide the claim. They show the claims team what does not fit, with the evidence, and the team decides.
                </p>

                <p className="text-body leading-[1.6]">
                  The checks work best when they start at first notification. For what an insurer can have in hand at that moment, see <Link href="/blog/first-notice-of-loss-priced-estimate" className={inlineLink}>what an insurer can have at first notice of loss</Link>. For why True Aim keeps the language model away from the parts of a decision that must be calculated, see <Link href="/blog/where-the-language-model-does-not-belong" className={inlineLink}>where the language model does not belong</Link>.
                </p>
              </MotionDiv>
              {/* Spot what does not fit. */}
              <MotionDiv {...fadeIn}>
                <h2 id="spot-what-does-not-fit" className={h2}>
                  Spot what does not fit.
                </h2>

                <p className={p}>
                  When the question is asked on day one, the honest claim moves faster and the rest gets attention while the facts are fresh.
                </p>

                <div className="bg-lilac rounded-pill px-8 py-6">
                  <p className="text-sm font-medium text-accent">
                    If every claim your team paid last month had been checked at first notification, which questions would you have asked before the money left?
                  </p>
                </div>
              </MotionDiv>

              {/* FAQ */}
              <MotionDiv {...fadeIn}>
                <h2 id="faq" className={h2}>
                  Frequently asked questions
                </h2>

                <FaqBlock faqs={faqs} />
              </MotionDiv>

              {/* Sources */}
              <MotionDiv {...fadeIn}>
                <h2 id="sources" className={h2}>
                  Sources
                </h2>

                <ul className="space-y-3 text-sm text-body leading-[1.6]">
                  <li>ABI, Fraudsters target bigger payouts as insurers detect £1.34 billion of bogus claims, 6 October 2026: <a href="https://www.abi.org.uk/media-hub/news-post/fraudsters-target-bigger-payouts-as-insurers-detect-134-billion-of-bogus-claims" className={inlineLink} rel="noopener noreferrer" target="_blank">abi.org.uk</a></li>
                  <li>Checks, flags, lines and document types covered: Reuben John, article inputs, 22 November 2026</li>
                </ul>
              </MotionDiv>
            </article>

            {/* Sidebar */}
            <aside aria-label="Article navigation">
              <MotionDiv
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease }}
                className="bg-card shadow-card rounded-pill p-8"
              >
                <h2 className="font-display font-semibold text-strong mb-4">On this page</h2>
                <nav aria-label="On this page">
                  <ol role="list" className="space-y-2.5 list-none p-0">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="block text-sm leading-snug text-body hover:text-accent transition-colors"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </MotionDiv>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
