import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "MCP Server for Recruitment CRM | Shamma",
  description: "Shamma is the world's first recruitment CRM with native MCP Server support. Connect your candidate database to Claude, ChatGPT, and any AI agent you already use.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://shamma.ai" },
        { "@type": "ListItem", "position": 2, "name": "MCP Server", "item": "https://shamma.ai/product/mcp-server" }
      ]
    },
    {
      "@type": "TechArticle",
      "headline": "MCP Server for Recruitment CRM: What It Is and Why It Matters",
      "description": "Shamma is the world's first recruitment CRM with native MCP (Model Context Protocol) Server support, enabling recruiters to connect their candidate database directly to Claude, ChatGPT, and any MCP-compatible AI agent.",
      "author": { "@type": "Organization", "name": "Shamma" },
      "publisher": { "@type": "Organization", "name": "Shamma", "url": "https://shamma.ai" }
    }
  ]
};

export default function ProductMCPServer() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-semibold text-brand-light mb-6">
            Industry First
          </span>
          <h1 className="animate-fade-up delay-1 max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            Your Recruitment Data. In Every AI Agent You Use.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
            Shamma is the world&apos;s first recruitment CRM with native MCP (Model Context Protocol) Server support. Connect your Shamma data to Claude, ChatGPT, and any MCP-compatible AI agent, enabling autonomous workflows like candidate briefings, pitch drafts, and market intelligence reports generated directly from your live CRM data.
          </p>
          <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Get a Demo <ArrowRight size={14} />
            </Link>
            <Link href="/product/ai" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* What is MCP */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">Background</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
                What is MCP?
              </h2>
              <p className="text-[14px] leading-relaxed text-fg-secondary mb-4">
                MCP (Model Context Protocol) is an open standard that lets AI systems like Claude and ChatGPT connect directly to external data sources and tools. Think of it as a standardised API that AI agents use to read, query, and act on your live data.
              </p>
              <p className="text-[14px] leading-relaxed text-fg-secondary mb-4">
                Before MCP, you could only give an AI model information by copying and pasting it into a chat window. With MCP, the AI can query your live database directly, as if it had secure, read-only access to your CRM.
              </p>
              <p className="text-[14px] leading-relaxed text-fg-secondary">
                Shamma&apos;s MCP Server exposes your recruitment data through this protocol. That means any MCP-compatible AI agent can query your candidates, contacts, job orders, and notes in real time, without you copying anything.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">Use cases</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
                What your team can do with it.
              </h2>
              <div className="space-y-3">
                {[
                  { title: "Candidate briefings from Claude", desc: "Ask Claude to shortlist candidates for a new CFO search. Claude queries your Shamma database, ranks profiles by fit, and writes the briefing document." },
                  { title: "Pitch drafts from live data", desc: "Have ChatGPT draft a candidate brief using live Shamma data. The pitch includes current role, key achievements, and your internal notes, all pulled automatically." },
                  { title: "Market intelligence reports", desc: "Ask an AI agent to analyse your candidate pipeline for a specific sector and produce a market insights report for a client. Runs against your live data." },
                  { title: "Automated sourcing workflows", desc: "Build multi-step agentic workflows: find candidates, enrich profiles, draft outreach, and add to a sequence, all triggered by a single prompt." },
                ].map((uc) => (
                  <div key={uc.title} className="rounded-xl border border-border bg-card p-5 hover:bg-card-hover transition-colors">
                    <h3 className="text-[14px] font-semibold text-fg mb-1">{uc.title}</h3>
                    <p className="text-[13px] leading-relaxed text-fg-muted">{uc.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[680px]">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">Strategic context</p>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
              First-mover advantage for tech-forward agencies.
            </h2>
            <p className="text-[15px] leading-relaxed text-fg-secondary mb-4">
              No other recruitment CRM supports MCP in 2026. Bullhorn doesn&apos;t. Loxo doesn&apos;t. Recruiterflow doesn&apos;t. Shamma is the only platform where your recruitment data works natively with the AI tools your team already uses.
            </p>
            <p className="text-[15px] leading-relaxed text-fg-secondary mb-4">
              For agencies building AI-first workflows, this is not a feature. It is the foundation. The agencies that connect their CRM data to AI agents in 2026 will have a structural productivity advantage over those that don&apos;t.
            </p>
            <p className="text-[15px] leading-relaxed text-fg-secondary">
              MCP Server is included in the Elite plan. For Agency plan users, access is available as an add-on. See pricing for details.
            </p>
            <div className="mt-6 flex gap-4">
              <Link href="/pricing" className="text-[13px] font-medium text-fg-muted hover:text-fg transition-colors inline-flex items-center gap-1">See pricing <ArrowRight size={11} /></Link>
              <Link href="/contact" className="text-[13px] font-medium text-fg-muted hover:text-fg transition-colors inline-flex items-center gap-1">Talk to sales <ArrowRight size={11} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[480px] mx-auto mb-10">
            See Shamma MCP in a live demo.
          </h2>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
            Book a Demo <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
