import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Switch from Loxo to Shamma | Loxo Alternative | Shamma",
  description: "Switch from Loxo in 7 days. All AI agents at a published price, semantic search at every plan, and free white-glove migration. No sales call required to see pricing.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function SwitchFromLoxo() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-block rounded-full border border-border bg-card px-3 py-1 text-[12px] text-fg-muted mb-6">Migration Guide</span>
          <h1 className="animate-fade-up delay-1 max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            Outgrowing Loxo Basic? Here&apos;s the Next Step.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
            Loxo Basic gives you a CRM and ATS at $169/user/month. The AI features you actually need, including natural language search, notetaker, and outreach agents, are on Loxo Professional, which doesn&apos;t publish its price. Shamma gives you all 7 AI agents at $119/user/month with pricing on the website, no sales call required.
          </p>
          <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Start Your Switch <ArrowRight size={14} />
            </Link>
            <Link href="/compare/shamma-vs-loxo" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
              Full Comparison
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-5">
            {["7-day migration", "All AI agents at $119/user/month", "Published pricing, no sales call", "White-glove data import"].map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-[13px] text-fg-muted">
                <Check size={13} className="text-fg-faint" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why agencies switch */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg max-w-[480px] mb-10">
            Why agencies switch from Loxo.
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { issue: "The AI pricing wall", desc: "Loxo Basic has the CRM and ATS. Everything useful for AI workflows, including natural language search and outreach agents, is on Professional, which requires a sales call. Shamma publishes all prices." },
              { issue: "Loxo Basic is more expensive", desc: "Loxo Basic is $169/user/month. Shamma Agency is $119/user/month and includes all 7 AI agents. For comparable AI capability, Shamma costs less." },
              { issue: "No MCP Server", desc: "Loxo does not support MCP Server. Shamma is the only recruitment CRM where your candidate database connects directly to Claude, ChatGPT, and external AI agents." },
            ].map((item) => (
              <div key={item.issue} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-[15px] font-semibold text-fg mb-2">{item.issue}</h3>
                <p className="text-[13px] leading-relaxed text-fg-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Migration steps */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-4">
                Switch from Loxo in 7 days.
              </h2>
              <p className="text-[14px] leading-relaxed text-fg-muted">The same process Shamma has run for 50+ CRM migrations.</p>
            </div>
            <div className="divide-y divide-border">
              {[
                { n: "01", t: "Book a migration call", d: "We confirm your Loxo plan and data structure." },
                { n: "02", t: "Export from Loxo", d: "We provide the exact export guide. Takes under an hour." },
                { n: "03", t: "Import into Shamma", d: "Full record import: candidates, contacts, companies, job history." },
                { n: "04", t: "Configure your workspace", d: "Pipeline stages, templates, automations, user permissions." },
                { n: "05", t: "Train your team", d: "Live onboarding session. Most teams are operational within the session." },
                { n: "06", t: "Go live", d: "Cancel Loxo. Start placing." },
              ].map((s) => (
                <div key={s.n} className="flex gap-6 py-6 first:pt-0">
                  <span className="text-[13px] font-mono text-fg-faint flex-shrink-0 mt-0.5">{s.n}</span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg mb-1">{s.t}</h3>
                    <p className="text-[13px] leading-relaxed text-fg-muted">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[480px] mx-auto mb-10">
            Start your switch from Loxo today.
          </h2>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
            Book Migration Call <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
