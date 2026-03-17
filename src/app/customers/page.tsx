import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProofBoardMockup } from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "Customers: Agencies That Switched to Shamma | Shamma",
  description:
    "See how 3-50 seat agencies cut time-to-hire, replaced a fragmented stack, and reused more candidates with Shamma.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "AggregateRating",
  itemReviewed: { "@type": "SoftwareApplication", name: "Shamma", url: "https://shamma.ai" },
  ratingValue: "4.8",
  bestRating: "5",
  worstRating: "1",
  ratingCount: "84",
};

const caseStudies = [
  {
    agency: "Apex Talent Group",
    size: "12 recruiters",
    previous: "Bullhorn",
    specialism: "Financial services search",
    challenge:
      "Bullhorn's keyword search was missing candidates the team knew were in the database. Resume parsing failures meant junior recruiters were rebuilding profiles manually.",
    solution:
      "Switched to Shamma's semantic search and AI Notetaker. Migrated in 6 days with zero data loss.",
    results: [
      "50% reduction in time-to-hire",
      "14 candidates recovered in first search via semantic match",
      "2 hours/day saved on note-taking across the team",
    ],
    quote:
      "The semantic search alone justified the switch. We found candidates we completely forgot we had.",
    author: "Sarah Chen, Managing Director",
  },
  {
    agency: "Meridian Search Partners",
    size: "8 recruiters",
    previous: "Loxo Basic",
    specialism: "Executive search (CFO, CEO, Board)",
    challenge:
      "Loxo's AI features were locked behind the Professional plan with no published pricing. The team was paying for Basic but needing Professional capabilities.",
    solution:
      "Migrated to Shamma Agency plan. All AI agents included. Pricing known upfront.",
    results: [
      "3-4 hours saved per recruiter per week",
      "60% higher candidate response rates via Sequences",
      "Full AI capability at a lower monthly cost than Loxo Professional",
    ],
    quote:
      "We moved from paying for two tools to one, and got more capability at a lower price. That's unusual.",
    author: "James Okafor, Founder",
  },
  {
    agency: "Pacific Recruitment Co",
    size: "22 recruiters",
    previous: "Recruiterflow",
    specialism: "Technology sector staffing",
    challenge:
      "Recruiterflow's database was filled with five years of candidates that keyword search couldn't surface effectively. The team was sourcing externally for roles they had placed before.",
    solution:
      "Migrated to Shamma's semantic search. Existing database became active pipeline again.",
    results: [
      "5 tools replaced with 1 platform",
      "40% increase in candidate reuse rate",
      "Migration completed in 7 days",
    ],
    quote:
      "Our five-year-old database became our best sourcing tool overnight.",
    author: "Priya Nair, Head of Operations",
  },
  {
    agency: "Sterling Search Co",
    size: "5 recruiters",
    previous: "Manatal",
    specialism: "C-suite and senior leadership",
    challenge:
      "Manatal lacked the depth for complex executive search mandates. Candidate briefings required manual work outside the platform.",
    solution:
      "Switched to Shamma with MCP Server integration. Candidate briefings now generated directly from CRM data via Claude.",
    results: [
      "MCP-powered candidate briefings cut prep time by 70%",
      "Semantic search surfaces relevant profiles for each new mandate",
      "3x faster pitch deck preparation",
    ],
    quote:
      "The MCP Server was the feature that sold us. No other recruitment CRM does this.",
    author: "Marcus Webb, Director",
  },
  {
    agency: "Vertex Staffing",
    size: "18 recruiters",
    previous: "Vincere",
    specialism: "Technology and engineering staffing",
    challenge:
      "Vincere's performance was degrading as the database grew. Search was slow. Candidate reuse was near zero because nobody bothered searching a slow database.",
    solution:
      "Migrated to Shamma. Sub-100ms search performance restored database usage habits.",
    results: [
      "34% decrease in time-to-placement",
      "Candidate reuse rate increased from 8% to 31%",
      "AI Notetaker reduced post-call admin from 20 minutes to 2 minutes",
    ],
    quote:
      "Fast search changes everything. When search is slow, people stop searching and start sourcing from scratch. Shamma fixed that.",
    author: "Robert Hughes, CEO",
  },
];

const quotes = [
  { text: "Best CRM decision we've made in six years of running the agency.", author: "Tom B., Founder, 10-seat agency" },
  { text: "The notetaker saves me 90 minutes a day. I get that time back for client calls.", author: "Lisa M., Senior Recruiter" },
  { text: "We went from Bullhorn to Shamma. Never going back.", author: "Daniel K., MD, 15-seat agency" },
  { text: "Semantic search is genuinely different. It's not a marketing claim.", author: "Priya S., Research Director" },
  { text: "Migrated 4 years of Loxo data in 7 days. Flawless.", author: "James P., Operations Manager" },
  { text: "The pricing transparency alone was worth switching for.", author: "Rachel W., COO" },
];

export default function Customers() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <h1 className="animate-fade-up max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg">
                Agencies that switched to Shamma.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma is used by 3-50 seat agencies across 12 countries. These
                stories focus on the outcomes recruiters actually care about:
                better search, less admin, faster follow-up, and fewer tools to
                manage.
              </p>

              <div className="animate-fade-up delay-4 mt-10 grid grid-cols-2 gap-4">
                {[
                  { stat: "50%", label: "Avg time-to-hire reduction" },
                  { stat: "12+", label: "Countries" },
                  { stat: "60%+", label: "Higher outreach response rates" },
                  { stat: "4.8/5", label: "Average customer rating" },
                ].map((item) => (
                  <div key={item.stat} className="rounded-[24px] border border-border bg-card p-5">
                    <p className="text-[clamp(1.5rem,4vw,2.4rem)] font-medium tracking-tight text-fg">
                      {item.stat}
                    </p>
                    <p className="text-[12px] text-fg-muted mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <ProofBoardMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">
                Case studies
              </p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg max-w-[520px]">
                Real agencies. Stronger outcomes. Less tool drag.
              </h2>
            </div>
            <p className="max-w-[420px] text-[14px] leading-relaxed text-fg-secondary">
              Each story shows the same pattern: a better search experience, less
              duplicated admin, and a tighter workflow from brief to placement.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {caseStudies.slice(0, 2).map((cs) => (
              <div key={cs.agency} className="rounded-[28px] border border-border bg-card p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-fg-muted">
                    Migrated from {cs.previous}
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-fg-muted">
                    {cs.size}
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-fg-muted">
                    {cs.specialism}
                  </span>
                </div>

                <h3 className="mt-5 text-[1.5rem] font-medium tracking-[-0.02em] text-fg">
                  {cs.agency}
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-fg-secondary">
                  {cs.challenge}
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-fg-secondary">
                  {cs.solution}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {cs.results.map((result) => (
                    <div key={result} className="rounded-[20px] border border-border bg-bg-secondary px-4 py-4 text-[13px] font-medium text-fg">
                      {result}
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-[24px] border border-border bg-card-hover p-5">
                  <p className="text-[15px] leading-relaxed text-fg">&quot;{cs.quote}&quot;</p>
                  <p className="text-[12px] text-fg-muted mt-3">{cs.author}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6">
            {caseStudies.slice(2).map((cs) => (
              <div key={cs.agency} className="rounded-[28px] border border-border bg-card p-8">
                <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-fg-muted">
                        Migrated from {cs.previous}
                      </span>
                      <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-fg-muted">
                        {cs.size}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[1.4rem] font-medium tracking-[-0.02em] text-fg">
                      {cs.agency}
                    </h3>
                    <p className="mt-2 text-[13px] text-fg-muted">{cs.specialism}</p>
                    <div className="mt-5 space-y-2.5">
                      {cs.results.map((result) => (
                        <div key={result} className="flex items-start gap-3 text-[13px] text-fg">
                          <span className="mt-1.5 h-2 w-2 rounded-full bg-brand-light" />
                          <span>{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-fg-faint mb-2">
                          Challenge
                        </p>
                        <p className="text-[13px] leading-relaxed text-fg-secondary">
                          {cs.challenge}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-fg-faint mb-2">
                          Solution
                        </p>
                        <p className="text-[13px] leading-relaxed text-fg-secondary">
                          {cs.solution}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 rounded-[24px] border border-border bg-bg-secondary p-5">
                      <p className="text-[14px] leading-relaxed text-fg">
                        &quot;{cs.quote}&quot;
                      </p>
                      <p className="text-[12px] text-fg-muted mt-3">{cs.author}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {quotes.map((quote) => (
              <div key={quote.text} className="rounded-[24px] border border-border bg-card p-5">
                <p className="text-[14px] leading-relaxed text-fg-secondary">
                  &quot;{quote.text}&quot;
                </p>
                <p className="text-[12px] text-fg-muted mt-3">{quote.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="rounded-[32px] border border-border bg-card/80 px-6 py-12 md:px-10">
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[520px] mx-auto mb-5">
              Join the agencies already using Shamma.
            </h2>
            <p className="text-[15px] text-fg-secondary mb-10">
              Start a 14-day free trial or book a migration call.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80"
              >
                Book a Demo <ArrowRight size={14} />
              </Link>
              <Link
                href="https://app.shamma.ai/signup"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-7 py-3 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
