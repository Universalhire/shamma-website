import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Executive Search Software | Shamma",
  description: "Shamma is purpose-built for executive search firms. Semantic search surfaces the right profiles for retained mandates. Branded submission decks, multi-client pipelines, AI briefings via MCP.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function ExecutiveSearch() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-block rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand-light mb-6">Executive Search</span>
          <h1 className="animate-fade-up delay-1 max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            Executive Search Software Built for Retained and Contingency Firms.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
            Shamma is purpose-built for executive search: semantic candidate matching that understands seniority and trajectory, branded submission decks, multi-client pipeline management, and AI-generated candidate briefings via MCP Server. The database intelligence your clients expect, at the speed they demand.
          </p>
          <div className="animate-fade-up delay-3 mt-10">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Get a Demo <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg max-w-[480px] mb-12">
            Built for complex, high-value mandates.
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { title: "Semantic search for senior profiles", desc: "Search for 'FTSE 250 CFO who moved into PE-backed SaaS' and Shamma surfaces profiles by meaning, not keywords. Find the right candidate without rebuilding searches from scratch every mandate." },
              { title: "Branded candidate submission decks", desc: "Generate professional candidate submission documents directly from CRM data. Formatted, branded, and client-ready in seconds. No manual formatting between candidates." },
              { title: "Multi-client pipeline management", desc: "Run 10 retained mandates simultaneously with separated pipelines per client. Each client sees only their own pipeline when you share access." },
              { title: "AI candidate briefings via MCP", desc: "Ask Claude to generate a candidate briefing from live Shamma data. Research Agent gathers company and contact intel before every client call. No more last-minute LinkedIn scrolling." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-card p-6 hover:bg-card-hover transition-colors">
                <h3 className="text-[16px] font-semibold text-fg mb-3">{f.title}</h3>
                <p className="text-[13px] leading-relaxed text-fg-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[480px] mx-auto mb-10">
            See Shamma for executive search.
          </h2>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
            Book a Demo <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
