import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import {
  PipelineWorkspaceMockup,
  SearchInsightMockup,
} from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "Recruitment CRM Software for Agencies | Shamma",
  description:
    "Shamma's recruitment CRM keeps candidates, clients, jobs, and pipeline in one fast workflow so recruiters spend less time stitching tools together.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const comparison = [
  { feature: "Semantic candidate search", shamma: true, bullhorn: false, loxo: true },
  { feature: "Sub-100ms UI performance", shamma: true, bullhorn: false, loxo: true },
  { feature: "AI notetaker included", shamma: true, bullhorn: false, loxo: false },
  { feature: "MCP Server support", shamma: true, bullhorn: false, loxo: false },
  { feature: "Transparent pricing", shamma: true, bullhorn: false, loxo: false },
  { feature: "Free migration support", shamma: true, bullhorn: false, loxo: false },
  { feature: "Built-in outreach sequences", shamma: true, bullhorn: false, loxo: true },
  { feature: "Job change alerts", shamma: true, bullhorn: false, loxo: true },
];

const crmPillars = [
  {
    title: "One place for every record",
    desc: "Candidates, contacts, companies, and jobs stay connected so the desk stops living across tabs and spreadsheets.",
  },
  {
    title: "Pipeline that keeps context",
    desc: "Move a search forward without losing the notes, messages, and internal updates attached to the work.",
  },
  {
    title: "Search that reuses the database",
    desc: "Shamma surfaces strong-fit candidates from the existing database before the team starts sourcing from scratch.",
  },
  {
    title: "Data that stays cleaner",
    desc: "Duplicate detection, shared views, and one workflow reduce the record sprawl that slows teams down later.",
  },
];

export default function ProductCRM() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex items-center gap-2 text-[12px] text-fg-muted mb-8">
            <Link href="/" className="hover:text-fg transition-colors">Home</Link>
            <span className="text-fg-faint">/</span>
            <span>CRM and Pipeline</span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="animate-fade-up inline-block rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand-light mb-6">
                CRM and Pipeline
              </span>
              <h1 className="animate-fade-up delay-1 max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg">
                The recruitment CRM that keeps the whole desk in one workflow.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 max-w-[580px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma&apos;s CRM keeps candidates, clients, jobs, and pipeline in
                one fast system. Recruiters move from brief to shortlist to
                follow-up without juggling five tools, rebuilding context, or
                waiting on slow search.
              </p>
              <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
                  Get a Demo <ArrowRight size={14} />
                </Link>
                <Link href="/pricing" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
                  See Pricing
                </Link>
              </div>
              <div className="animate-fade-up delay-4 mt-8 flex flex-wrap gap-3">
                {[
                  "One place for candidate and client context",
                  "Faster search across the full database",
                  "Pipeline, notes, and follow-up stay connected",
                ].map((item) => (
                  <div key={item} className="rounded-full border border-border bg-card px-4 py-2 text-[12px] text-fg-secondary">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <PipelineWorkspaceMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">What it changes</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg max-w-[520px]">
                The CRM stops being a place the team updates later. It becomes the live workspace.
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {crmPillars.map((pillar) => (
                  <div key={pillar.title} className="rounded-[24px] border border-border bg-card p-5">
                    <h3 className="text-[15px] font-semibold text-fg mb-2">{pillar.title}</h3>
                    <p className="text-[13px] leading-relaxed text-fg-muted">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SearchInsightMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">How it stacks up</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg max-w-[460px]">
                Shamma vs Bullhorn vs Loxo
              </h2>
              <p className="mt-5 text-[14px] leading-relaxed text-fg-secondary max-w-[430px]">
                The difference is not just feature count. It is how quickly the team can find context, move the role forward, and trust the database enough to reuse it.
              </p>
            </div>

            <div>
              <div className="overflow-x-auto rounded-[24px] border border-border bg-card">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border bg-bg-secondary">
                      <th className="px-6 py-4 text-[13px] font-semibold text-fg-muted">Feature</th>
                      <th className="px-6 py-4 text-[13px] font-semibold text-brand-light">Shamma</th>
                      <th className="px-6 py-4 text-[13px] font-semibold text-fg-muted">Bullhorn</th>
                      <th className="px-6 py-4 text-[13px] font-semibold text-fg-muted">Loxo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {comparison.map((row) => (
                      <tr key={row.feature} className="hover:bg-card transition-colors">
                        <td className="px-6 py-4 text-[13px] text-fg-secondary">{row.feature}</td>
                        <td className="px-6 py-4">
                          {row.shamma ? <Check size={15} className="text-fg" /> : <X size={15} className="text-fg-faint" />}
                        </td>
                        <td className="px-6 py-4">
                          {row.bullhorn ? <Check size={15} className="text-fg-muted" /> : <X size={15} className="text-fg-faint" />}
                        </td>
                        <td className="px-6 py-4">
                          {row.loxo ? <Check size={15} className="text-fg-muted" /> : <X size={15} className="text-fg-faint" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/compare/shamma-vs-bullhorn" className="text-[13px] font-medium text-fg-muted hover:text-fg transition-colors inline-flex items-center gap-1">
                  Full Bullhorn comparison <ArrowRight size={11} />
                </Link>
                <Link href="/compare/shamma-vs-loxo" className="text-[13px] font-medium text-fg-muted hover:text-fg transition-colors inline-flex items-center gap-1">
                  Full Loxo comparison <ArrowRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="rounded-[32px] border border-border bg-card/80 px-6 py-12 md:px-10">
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[520px] mx-auto mb-5">
              See the CRM in a live demo.
            </h2>
            <p className="text-[15px] text-fg-secondary mb-10 max-w-[420px] mx-auto">
              See how Shamma keeps candidate, client, and pipeline context connected from first search to final follow-up.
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
