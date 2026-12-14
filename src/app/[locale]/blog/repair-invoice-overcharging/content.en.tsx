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
  { id: "why-unchecked", heading: "Why it goes unchecked" },
  { id: "most-common", heading: "The most common kinds" },
  { id: "compared-against", heading: "What each line is compared against" },
  { id: "result", heading: "What the result shows" },
  { id: "quotes", heading: "Checking quotes first" },
  { id: "what-it-does-not-do", heading: "What these checks do not do" },
  { id: "faq", heading: "Frequently asked questions" },
];

const h2 = "font-display text-[28px] md:text-[32px] font-bold text-strong mt-14 mb-4 scroll-mt-24";
const p = "text-body leading-[1.6] mb-5";
const inlineLink = "text-link underline hover:text-accent";

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
      <span>{children}</span>
    </li>
  );
}

export default async function RepairInvoiceOverchargingBlogPost({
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
              Why most overcharging on repair invoices goes unchecked
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted">
              <div className="flex items-center gap-2">
                <User aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />
                <span>
                  By{" "}
                  <Link href="/authors/arnaud-terville" rel="author" className="text-body underline hover:text-accent">
                    Arnaud Terville
                  </Link>
                  , Sales Director, True Aim
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />
                4 min read
              </div>
              <Link href="/authors/arnaud-terville" className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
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
                    Most overcharging on property repair invoices is never looked at. It is not hidden. It sits on ordinary invoices, below the threshold at which anyone checks them.
                  </p>
                </div>
              </MotionDiv>

              <MotionDiv {...fadeIn}>
                <p className="text-body leading-[1.6]">
                  This article sets out why the claims audit misses it, which kinds of overcharging come up most often and what changes when every line of every quote and invoice is checked.
                </p>
              </MotionDiv>

              {/* Why it goes unchecked */}
              <MotionDiv {...fadeIn}>
                <h2 id="why-unchecked" className={h2}>
                  Why does overcharging on repair invoices go unchecked?
                </h2>

                <p className={p}>
                  For three reasons, and none of them is a lack of care.
                </p>

                <ul className="space-y-3 text-body leading-[1.6] mb-5">
                  <Bullet><strong className="text-strong">Audit economics.</strong> A desk audit or a loss adjuster costs too much for frequent, low to mid value claims. So insurers set a high review threshold and approve the rest.</Bullet>
                  <Bullet><strong className="text-strong">No public price list.</strong> Motor claims have parts catalogues. The property trades, such as plumbers, glaziers, roofers and painters, mostly publish no price list, so there is nothing simple to check a line against.</Bullet>
                  <Bullet><strong className="text-strong">Time and volume.</strong> Claims handlers are measured on cycle time. They cannot check thousands of line items against local trade rates by hand.</Bullet>
                </ul>

                <p className="text-body leading-[1.6]">
                  The result is that the claims audit looks at a small share of invoices, and the overcharging sits in the rest.
                </p>
              </MotionDiv>

              {/* The most common kinds */}
              <MotionDiv {...fadeIn}>
                <h2 id="most-common" className={h2}>
                  Which kinds of overcharging come up most often?
                </h2>

                <ul className="space-y-3 text-body leading-[1.6]">
                  <Bullet><strong className="text-strong">Unit rates and labour above the local market.</strong> Hourly rates or fixed-price tasks priced above the median for that trade in that region.</Bullet>
                  <Bullet><strong className="text-strong">Items outside the scope of work.</strong> Work or materials on the final invoice that were never approved in the initial damage assessment.</Bullet>
                  <Bullet><strong className="text-strong">Quantities and duplicates.</strong> Materials billed twice, overlapping labour hours or inflated surface measurements in square or linear metres.</Bullet>
                </ul>
              </MotionDiv>

              {/* What each line is compared against */}
              <MotionDiv {...fadeIn}>
                <h2 id="compared-against" className={h2}>
                  What does each invoice line get compared against?
                </h2>

                <p className={p}>
                  True Aim&apos;s <Link href="/platform/invoice-benchmarking" className={inlineLink}>Invoice Benchmarking</Link> compares every line with the market price range for that trade in that region. Prices are set by region, so a line from an expensive area is not flagged just for being in an expensive area.
                </p>

                <p className="text-body leading-[1.6]">
                  In Switzerland, the benchmark draws on more than 100,000 property-claim invoices, so it works from the first invoice. In other markets, True Aim builds it with local partners and from the data the insurer already holds, such as its own past invoices and supplier rate cards. It keeps learning from the invoices the insurer accepts.
                </p>
              </MotionDiv>

              {/* What the result shows */}
              <MotionDiv {...fadeIn}>
                <h2 id="result" className={h2}>
                  What does the result show?
                </h2>

                <p className={p}>
                  Each line gets a red, amber or green result: in range, check, or over the benchmark. Next to it are the expected market price and the difference, as a percentage and as an amount.
                </p>

                <p className={p}>
                  The result serves two teams:
                </p>

                <ul className="space-y-3 text-body leading-[1.6] mb-5">
                  <Bullet><strong className="text-strong">Claims handlers</strong> see which lines need attention. Disputed lines go into a drafted request to the contractor for a corrected invoice, ready to send.</Bullet>
                  <Bullet><strong className="text-strong">Procurement</strong> sees each supplier&apos;s record over time: how often its lines are flagged, how its prices compare and how fast it turns work around. That gives supplier reviews and volume decisions a record to work from.</Bullet>
                </ul>

                <blockquote className="border-l-2 border-ta-blue pl-6">
                  <p className="text-body-lg text-strong">
                    &ldquo;Procurement teams spend months negotiating framework agreements, yet most leakage happens below the audit threshold on everyday invoices nobody has time to open. When you benchmark every single line across quotes and invoices automatically, you stop guessing which suppliers are fair: you have line-by-line proof to pay exactly what is owed,&rdquo; says Arnaud Terville, Sales Director at True Aim.
                  </p>
                </blockquote>
              </MotionDiv>

              {/* Checking quotes first */}
              <MotionDiv {...fadeIn}>
                <h2 id="quotes" className={h2}>
                  Checking quotes before the work, not only invoices after it
                </h2>

                <p className={p}>
                  The same check runs earlier. Before any repair starts, Invoice Benchmarking compares the competing quotes for the same claim side by side, flags the lines that sit outside the range and recommends a provider, with the reasons written down.
                </p>

                <p className="text-body leading-[1.6]">
                  That moves the question to the point where it is cheapest to ask. A line queried on a quote changes the job before it is done. The same line on a final invoice means a correction request and a delay for everyone. For the scope those quotes are checked against, see <Link href="/blog/first-notice-of-loss-priced-estimate" className={inlineLink}>what an insurer can have at first notice of loss</Link>.
                </p>
              </MotionDiv>

              {/* What these checks do not do */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-it-does-not-do" className={h2}>
                  What these checks do not do
                </h2>

                <p className={p}>
                  They do not decide what is paid and they do not accuse a supplier. A line over the benchmark is a reason to ask, and most differences have an ordinary explanation. The claims handler decides, and the procurement team decides what a supplier&apos;s record means.
                </p>

                <p className="text-body leading-[1.6]">
                  For what overcharging adds up to across the book, and how insurers measure it, see <Link href="/blog/claims-leakage" className={inlineLink}>what is claims leakage, and how do insurers measure it</Link>.
                </p>
              </MotionDiv>

              {/* Pay what is owed. */}
              <MotionDiv {...fadeIn}>
                <h2 id="pay-what-is-owed" className={h2}>
                  Pay what is owed.
                </h2>

                <p className={p}>
                  When every line is checked, the claims audit stops depending on which invoices someone had time to open.
                </p>

                <div className="bg-lilac rounded-pill px-8 py-6">
                  <p className="text-sm font-medium text-accent">
                    If you took twenty of last month&apos;s property invoices below your review threshold and checked each line against the local market rate, how many would you send back?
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
                  <li>True Aim, <Link href="/platform/invoice-benchmarking" className={inlineLink}>Invoice Benchmarking</Link></li>
                  <li>Causes, comparison basis, results, types of overcharging and quotes: Arnaud Terville, article inputs, 3 December 2026</li>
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
