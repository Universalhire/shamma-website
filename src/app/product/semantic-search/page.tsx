import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SearchInsightMockup } from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "Semantic Candidate Search | AI Candidate Matching | Shamma",
  description:
    "Shamma searches your candidate database by meaning, not just exact keywords, so recruiters can recover better-fit candidates faster.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function ProductSemanticSearch() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="animate-fade-up inline-block rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand-light mb-6">
                Semantic Search
              </span>
              <h1 className="animate-fade-up delay-1 max-w-[780px] text-[clamp(2.2rem,5.5vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg">
                Find the candidate you mean, not just the one that matches the exact phrase.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 max-w-[580px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma semantic search helps recruiters recover the candidates
                already sitting in the database. Search by fit, background, and
                role shape, and surface strong matches even when the wording on
                the CV is different.
              </p>
              <div className="animate-fade-up delay-3 mt-10 flex flex-wrap gap-3">
                {[
                  "Recover more candidate reuse",
                  "Search by intent, not only keywords",
                  "Surface better-fit profiles faster",
                ].map((item) => (
                  <div key={item} className="rounded-full border border-border bg-card px-4 py-2 text-[12px] text-fg-secondary">
                    {item}
                  </div>
                ))}
              </div>
              <div className="animate-fade-up delay-4 mt-8">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
                  See It In Action <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <SearchInsightMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">How keyword search fails you</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
                The candidate is in your database. Keyword search still misses them.
              </h2>
              <div className="space-y-4">
                {[
                  { scenario: 'You search "sales manager"', problem: "Misses the Commercial Director, VP Revenue, Head of New Business, and everyone who uses different wording for the same type of role." },
                  { scenario: 'You search "CFO candidate"', problem: "Misses the Finance Director, Group Financial Controller, and the VP Finance who is ready to step up." },
                  { scenario: 'You search "Big 4 background"', problem: "Misses the candidate who wrote PricewaterhouseCoopers on their CV instead of PwC." },
                ].map((item) => (
                  <div key={item.scenario} className="rounded-[24px] border border-border bg-card p-5">
                    <p className="text-[13px] font-semibold text-fg mb-1">{item.scenario}</p>
                    <p className="text-[13px] leading-relaxed text-fg-muted">{item.problem}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-light mb-4">How Shamma works</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
                Understanding what you mean, not just what you typed.
              </h2>
              <div className="space-y-4">
                {[
                  { step: "Embeddings at ingestion", desc: "Every candidate profile is converted into a vector embedding so the system captures the shape and meaning of the record, not just its exact terms." },
                  { step: "Query by intent", desc: "When the recruiter searches, the query is compared by meaning. That helps similar backgrounds and transferable profiles surface together." },
                  { step: "Results that feel immediate", desc: "The best matches surface fast enough that recruiters keep using the database instead of defaulting to brand-new sourcing." },
                ].map((item) => (
                  <div key={item.step} className="rounded-[24px] border border-brand-subtle bg-brand-subtle p-5">
                    <p className="text-[13px] font-semibold text-brand-light mb-1">{item.step}</p>
                    <p className="text-[13px] leading-relaxed text-fg-secondary">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[720px]">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">Plain language explanation</p>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
              What are vector embeddings?
            </h2>
            <p className="text-[15px] leading-relaxed text-fg-secondary mb-4">
              A vector embedding is a numerical representation of text that captures its meaning. Phrases that mean similar things end up near each other, even if they use different words.
            </p>
            <p className="text-[15px] leading-relaxed text-fg-secondary mb-4">
              For recruiters, that means terms like sales director, head of commercial, VP revenue, and business development lead can all be recognised as related profiles instead of living in separate keyword buckets.
            </p>
            <p className="text-[15px] leading-relaxed text-fg-secondary">
              The result is simple: the historical candidate database becomes a useful competitive asset again instead of a graveyard of old CVs.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="rounded-[32px] border border-border bg-card/80 px-6 py-12 md:px-10">
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[560px] mx-auto mb-5">
              Stop losing candidates to keyword gaps.
            </h2>
            <p className="text-[15px] text-fg-secondary mb-10 max-w-[460px] mx-auto">
              See Shamma semantic search run against a real candidate database in a live demo.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Book a Demo <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
