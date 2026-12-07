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
  { id: "what-is-leakage", heading: "What claims leakage is" },
  { id: "where-it-enters", heading: "Where leakage enters" },
  { id: "how-measured", heading: "How it is measured today" },
  { id: "before-payment", heading: "Checking before payment" },
  { id: "referral-rate", heading: "Leakage and the referral rate" },
  { id: "finance-question", heading: "Why it is a finance question" },
  { id: "what-it-does-not-do", heading: "What these checks do not do" },
  { id: "faq", heading: "Frequently asked questions" },
];

const h2 = "font-display text-[28px] md:text-[32px] font-bold text-strong mt-14 mb-4 scroll-mt-24";
const p = "text-body leading-[1.6] mb-5";
const inlineLink = "text-link underline hover:text-accent";

export default async function ClaimsLeakageBlogPost({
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
              What is claims leakage, and how do insurers measure it?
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
                    Claims leakage is the amount an insurer pays above what it owes on a claim. It rarely shows up in a single file. It shows up later, in the result, once the money has been paid.
                  </p>
                </div>
              </MotionDiv>

              <MotionDiv {...fadeIn}>
                <p className="text-body leading-[1.6]">
                  This article sets out where leakage comes from, how insurers measure it today and what changes when it is checked on every claim before payment.
                </p>
              </MotionDiv>

              {/* What claims leakage is */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-is-leakage" className={h2}>
                  What is claims leakage?
                </h2>

                <p className={p}>
                  Leakage has two sources:
                </p>

                <ul className="space-y-3 text-body leading-[1.6] mb-5">
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">A payment the policy wording does not support.</strong> A line the wording excludes, or a limit or deductible that was not applied.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">A payment above the fair cost of the work.</strong> A rate, a quantity or an item on a quote or invoice that is above the market or outside the scope of work.</span>
                  </li>
                </ul>

                <p className="text-body leading-[1.6]">
                  Both are money paid that was not owed. Leakage is a process problem, not a people problem: most of it goes unseen for lack of data, not for lack of attention.
                </p>
              </MotionDiv>
              {/* Where leakage enters */}
              <MotionDiv {...fadeIn}>
                <h2 id="where-it-enters" className={h2}>
                  Where does leakage enter a claim?
                </h2>

                <p className={p}>
                  At two points.
                </p>

                <p className={p}>
                  The first is <strong className="text-strong">coverage</strong>: lines the wording excludes, and limits or deductibles that are not applied.
                </p>

                <p className="text-body leading-[1.6]">
                  The second is <strong className="text-strong">price</strong>: rates, quantities and items on the quote or invoice that are above the market or outside the scope of work. On property and motor claims, price is usually the larger and the less visible part. A coverage error is often visible in the wording. A price error looks like an ordinary invoice.
                </p>
              </MotionDiv>
              {/* How it is measured today */}
              <MotionDiv {...fadeIn}>
                <h2 id="how-measured" className={h2}>
                  How do insurers measure claims leakage today?
                </h2>

                <p className={p}>
                  Most insurers measure leakage after payment. A team takes a sample of closed files and checks them again, against the wording and against a price benchmark. Retrospective reviews of closed files have shown leakage of up to 6% of the amount paid.
                </p>

                <p className={p}>
                  A reliable measure needs three things:
                </p>

                <ul className="space-y-3 text-body leading-[1.6] mb-5">
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span>A sample that represents the whole book.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span>An independent check of each file against the wording.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span>A market price benchmark for each trade and region.</span>
                  </li>
                </ul>

                <p className="text-body leading-[1.6]">
                  The weakness is time. The result comes months later and from a small sample. By then the money has already been paid, and recovering it from a supplier is slow and often fails.
                </p>
              </MotionDiv>
              {/* Checking before payment */}
              <MotionDiv {...fadeIn}>
                <h2 id="before-payment" className={h2}>
                  How leakage can be checked before payment
                </h2>

                <p className={p}>
                  True Aim runs the same checks on every claim, before payment, at three stages.
                </p>

                <p className={p}>
                  <strong className="text-strong">Coverage.</strong> <Link href="/platform/automated-coverage-check" className={inlineLink}>Automated Coverage Check</Link> tests each line of the claim against the wording. Each line shows whether it is covered, excluded, partly covered or referred, with the clause it rests on and the amount.
                </p>

                <p className={p}>
                  <strong className="text-strong">Quotes.</strong> At the quotation stage, True Aim compares the quotes from different suppliers line by line with the scope of work and with the market price for that trade and region.
                </p>

                <p className={p}>
                  <strong className="text-strong">Invoices.</strong> When the invoice arrives, <Link href="/platform/invoice-benchmarking" className={inlineLink}>Invoice Benchmarking</Link> checks it line by line against the accepted quote and runs the same market price test again. Each difference is shown with its reason, and True Aim can prepare a request to the supplier for a corrected invoice.
                </p>

                <p className="text-body leading-[1.6]">
                  The claims handler sees each result and decides what is paid. What changes is when the question is asked: on every claim, before the money leaves, rather than on a sample, months after.
                </p>
              </MotionDiv>
              {/* Leakage and the referral rate */}
              <MotionDiv {...fadeIn}>
                <h2 id="referral-rate" className={h2}>
                  Read leakage next to the referral rate
                </h2>

                <p className={p}>
                  Leakage on its own can mislead. If leakage falls only because more claims are sent to a person, the cost has not gone away. It has moved into handling time.
                </p>

                <p className="text-body leading-[1.6]">
                  So read the two together. The aim is lower leakage with a referral rate that stays the same or goes down. That is the same pairing we set out in <Link href="/blog/insurance-claims-automation" className={inlineLink}>insurance claims automation: what to automate first and how to measure it</Link>.
                </p>
              </MotionDiv>
              {/* Why it is a finance question */}
              <MotionDiv {...fadeIn}>
                <h2 id="finance-question" className={h2}>
                  Why leakage is a finance question
                </h2>

                <p className={p}>
                  Leakage does not appear as a line in the claims report, so it is easy to treat as a claims team matter. Its effect lands in the result.
                </p>

                <blockquote className="border-l-2 border-ta-blue pl-6">
                  <p className="text-body-lg text-strong">
                    &ldquo;Leakage does not show in the claims report. It shows in the business operating profit. Each euro of leakage that is stopped goes straight to the bottom line, with no new premium, no new customers and no extra capital. When leakage of up to 6% is set against an underwriting margin of a few points, stopping it before payment is one of the fastest ways an insurer can improve its result,&rdquo; says Reuben John, Co-founder and CEO of True Aim.
                  </p>
                </blockquote>
              </MotionDiv>
              {/* What these checks do not do */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-it-does-not-do" className={h2}>
                  What these checks do not do
                </h2>

                <p className={p}>
                  They do not decide what is paid, and they do not promise a saving. They show the claims handler where a line departs from the wording or the market, with the reason, and the handler decides. Most differences have an ordinary explanation, and the check makes it quick to ask.
                </p>

                <p className="text-body leading-[1.6]">
                  For why a difference is cheaper to raise early than to recover later, see <Link href="/blog/inconsistency-at-first-notification" className={inlineLink}>why inconsistency is cheaper to catch at first notification than after a claim is paid</Link>.
                </p>
              </MotionDiv>
              {/* Pay what is owed. */}
              <MotionDiv {...fadeIn}>
                <h2 id="pay-what-is-owed" className={h2}>
                  Pay what is owed.
                </h2>

                <p className={p}>
                  When every line is checked against the wording and the market before payment, the finance team stops learning about leakage from a sample, months after the fact.
                </p>

                <div className="bg-lilac rounded-pill px-8 py-6">
                  <p className="text-sm font-medium text-accent">
                    If you reviewed ten of last quarter&apos;s paid claims against the wording and the market price, how many lines would you question?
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
                  <li>Definition, where leakage enters, measurement and the up to 6% figure: Reuben John, article inputs, 22 November 2026</li>
                  <li>How the checks work: True Aim, <Link href="/platform/automated-coverage-check" className={inlineLink}>Automated Coverage Check</Link> and <Link href="/platform/invoice-benchmarking" className={inlineLink}>Invoice Benchmarking</Link></li>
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
