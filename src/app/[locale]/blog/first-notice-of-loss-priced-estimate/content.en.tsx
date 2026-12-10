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
  { id: "what-goes-in", heading: "What the insurer receives" },
  { id: "what-comes-back", heading: "What comes back" },
  { id: "pricing", heading: "How the estimate is priced" },
  { id: "which-claims", heading: "Which claims it covers" },
  { id: "site-visits", heading: "Loss adjusters and site visits" },
  { id: "claims-handler", heading: "What the claims handler does" },
  { id: "reserve", heading: "For the CFO: the initial reserve" },
  { id: "what-it-does-not-do", heading: "What it does not do" },
  { id: "faq", heading: "Frequently asked questions" },
];

const h2 = "font-display text-[28px] md:text-[32px] font-bold text-strong mt-14 mb-4 scroll-mt-24";
const p = "text-body leading-[1.6] mb-5";
const inlineLink = "text-link underline hover:text-accent";

export default async function FirstNoticeOfLossPricedEstimateBlogPost({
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
              What an insurer can have at first notice of loss: a priced estimate and a full scope of work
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
                    At first notice of loss (FNOL), most property claims start as a few photographs and a description. The estimate, the scope of work and the reserve usually come later, once someone has seen the damage.
                  </p>
                </div>
              </MotionDiv>

              <MotionDiv {...fadeIn}>
                <p className="text-body leading-[1.6]">
                  True Aim&apos;s <Link href="/platform/ai-damage-assessment-and-reporting" className={inlineLink}>AI Damage Assessment &amp; Reporting</Link> moves that work to the start of the claim. From what the policyholder sends at first notification, it returns a priced estimate, a full scope of work and a list of what a person still has to check. This article sets out what goes in, what comes back and what the claims team does with it.
                </p>
              </MotionDiv>

              {/* What the insurer receives */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-goes-in" className={h2}>
                  What does the insurer receive at first notice of loss?
                </h2>

                <p className="text-body leading-[1.6]">
                  The policyholder or the insurer sends photographs or video, a short description of the damage and any claim documents they have. True Aim also reads the customer and claims history from the insurer&apos;s core system, so the claim is read in context from the start.
                </p>
              </MotionDiv>
              {/* What comes back */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-comes-back" className={h2}>
                  What comes back: three items
                </h2>

                <p className={p}>
                  AI Damage Assessment &amp; Reporting returns three items at first notification:
                </p>

                <ul className="space-y-3 text-body leading-[1.6] mb-5">
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">A line-by-line priced estimate, with a cost range.</strong> Each line of the repair has its own price.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">A full scope of work.</strong> The trades the repair needs, the order the work must run in and the estimated duration.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-accent mt-1">&bull;</span>
                    <span><strong className="text-strong">A list of what is missing or must be verified.</strong> The evidence that has not arrived yet, and the items a person has to confirm.</span>
                  </li>
                </ul>

                <p className={p}>
                  The third item matters as much as the first two. The claims handler can see what the estimate rests on and where it still needs a person.
                </p>

                <blockquote className="border-l-2 border-ta-blue pl-6">
                  <p className="text-body-lg text-strong">
                    &ldquo;On day one, a claim is usually a photo and a guess. With a priced estimate and a scope of work, it becomes a plan that the claims team can act on and reserve against,&rdquo; says Reuben John, Co-founder and CEO of True Aim.
                  </p>
                </blockquote>
              </MotionDiv>
              {/* How the estimate is priced */}
              <MotionDiv {...fadeIn}>
                <h2 id="pricing" className={h2}>
                  How is the estimate priced?
                </h2>

                <p className={p}>
                  Each line of the estimate is priced against historical repair invoices for the same trade and region. The benchmark is built on 101,376 motor and property invoices from <a href="https://www.yarowa.com/" className={inlineLink} rel="noopener noreferrer" target="_blank">Yarowa</a> and its insurance clients.
                </p>

                <p className="text-body leading-[1.6]">
                  Because the data combines several insurers, the benchmark shows what the market pays in each region, not only what one insurer has paid in the past. An insurer can add its own invoices. The estimate then shows both its own prices and the market price, side by side. The quotes that come back from contractors later can be checked against the same benchmark with <Link href="/platform/invoice-benchmarking" className={inlineLink}>Invoice Benchmarking</Link>.
                </p>
              </MotionDiv>
              {/* Which claims it covers */}
              <MotionDiv {...fadeIn}>
                <h2 id="which-claims" className={h2}>
                  Which claims does it cover today?
                </h2>

                <p className="text-body leading-[1.6]">
                  Today AI Damage Assessment &amp; Reporting covers home, buildings and contents claims, for water, storm, hail and roof damage.
                </p>
              </MotionDiv>
              {/* Loss adjusters and site visits */}
              <MotionDiv {...fadeIn}>
                <h2 id="site-visits" className={h2}>
                  Where does a loss adjuster or a site visit still come in?
                </h2>

                <p className="text-body leading-[1.6]">
                  Rules that the insurer sets, on the amount and on confidence, decide which claims go to a loss adjuster or a site visit. The person who goes gets an organised case file and a short list of the items to verify, rather than a blank page. Site visits go where they change the answer.
                </p>
              </MotionDiv>
              {/* What the claims handler does */}
              <MotionDiv {...fadeIn}>
                <h2 id="claims-handler" className={h2}>
                  What does the claims handler do with the estimate?
                </h2>

                <p className={p}>
                  The handler examines the estimate and the scope. From there the handler can confirm them, change them or ask the policyholder for more photographs. The handler then sends the scope to contractors for quotes. The contractor&apos;s final price is subject to verification on site.
                </p>

                <p className="text-body leading-[1.6]">
                  The estimate prepares the work. The handler decides what happens next.
                </p>
              </MotionDiv>
              {/* For the CFO: the initial reserve */}
              <MotionDiv {...fadeIn}>
                <h2 id="reserve" className={h2}>
                  For the CFO: a reasoned basis for the initial reserve
                </h2>

                <p className={p}>
                  The cost range gives the claims team a reasoned basis for the initial reserve at notification. Instead of a guess, the reserve can start from an early range built on the evidence in the claim and on what the market pays for that work in that region.
                </p>

                <p className="text-body leading-[1.6]">
                  The range is not exact, final or a settlement value. It is an early, evidence-based range, and the claims team owns it. It is refined as the contractors&apos; quotes come in and the final price is verified on site.
                </p>
              </MotionDiv>
              {/* What it does not do */}
              <MotionDiv {...fadeIn}>
                <h2 id="what-it-does-not-do" className={h2}>
                  What AI damage assessment does not do
                </h2>

                <p className={p}>
                  The loss adjuster still goes where the insurer&apos;s rules send them, and the claims team still settles the claim. AI Damage Assessment &amp; Reporting gives the claims team an estimate, a scope and a list of what to check on day one, and the claims team decides what happens.
                </p>

                <p className="text-body leading-[1.6]">
                  It is also about damage and cost, not cover. Whether a line is covered by the policy is a separate question, answered against the wording. For how that check works, see <Link href="/blog/automated-coverage-check" className={inlineLink}>how an automated coverage check is completed in minutes</Link>.
                </p>
              </MotionDiv>
              {/* We turn the claim file into the finished piece of work. */}
              <MotionDiv {...fadeIn}>
                <h2 id="finished-piece-of-work" className={h2}>
                  We turn the claim file into the finished piece of work.
                </h2>

                <p className={p}>
                  When the scope is clear at first notification, the team&apos;s time goes to the claims that need a visit and a conversation. For the order in which most insurers automate, see <Link href="/blog/insurance-claims-automation" className={inlineLink}>insurance claims automation: what to automate first and how to measure it</Link>.
                </p>

                <div className="bg-lilac rounded-pill px-8 py-6">
                  <p className="text-sm font-medium text-accent">
                    If every property claim arrived with a priced scope on day one, which site visits would your team still make?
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
                  <li>True Aim, AI Damage Assessment &amp; Reporting: <Link href="/platform/ai-damage-assessment-and-reporting" className={inlineLink}>trueaim.ai/en/platform/ai-damage-assessment-and-reporting/</Link></li>
                  <li>Inputs, pricing data, scope, coverage of lines and reserving: Reuben John, article inputs, 22 November 2026</li>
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
