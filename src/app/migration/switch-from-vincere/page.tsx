import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Switch from Vincere to Shamma | Vincere Alternative | Shamma",
  description: "Switch from Vincere in 7 days. Shamma offers modern AI agents, semantic search, and transparent pricing from $69/user/month. White-glove migration included.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function SwitchFromVincere() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-block rounded-full border border-border bg-card px-3 py-1 text-[12px] text-fg-muted mb-6">Migration Guide</span>
          <h1 className="animate-fade-up delay-1 max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            Ready to Move Beyond Vincere? Here&apos;s How.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
            Vincere is built for global staffing with strong multi-currency support. Shamma is built for AI intelligence and modern performance. If your agency operates in one primary market and needs deeper AI capability, Shamma is the next platform. Migration takes 7 days.
          </p>
          <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Start Your Switch <ArrowRight size={14} />
            </Link>
            <Link href="/compare/shamma-vs-vincere" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
              Full Comparison
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-5">
            {["7-day migration", "7 AI agents included", "Transparent pricing from $69/user", "Sub-100ms performance"].map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-[13px] text-fg-muted">
                <Check size={13} className="text-fg-faint" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg max-w-[480px] mb-10">
            Switch from Vincere in 7 days.
          </h2>
          <div className="divide-y divide-border max-w-[680px]">
            {[
              { n: "01", t: "Book a migration call", d: "We map your Vincere data structure and confirm the export format." },
              { n: "02", t: "Export your data", d: "Vincere supports full data export. We guide your team through the process." },
              { n: "03", t: "Import into Shamma", d: "Candidates, contacts, companies, job history, notes, and attachments." },
              { n: "04", t: "Configure your workspace", d: "Pipeline stages, templates, automations, and user permissions." },
              { n: "05", t: "Team training", d: "Live onboarding session. Full platform walkthrough for your team." },
              { n: "06", t: "Go live", d: "Cancel Vincere. Start using Shamma." },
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
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[480px] mx-auto mb-10">
            Start your switch from Vincere today.
          </h2>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
            Book Migration Call <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
