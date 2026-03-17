import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Staffing Agency Software | Shamma",
  description: "Shamma helps staffing firms manage high-volume placements with AI-powered candidate matching, automated outreach sequences, and a unified CRM and ATS.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function Staffing() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-block rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand-light mb-6">Staffing Firms</span>
          <h1 className="animate-fade-up delay-1 max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            Staffing Software That Keeps Up With High-Volume Placements.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
            Shamma helps staffing firms match candidates to roles at speed. Semantic search surfaces the right profiles from your database instantly. Automated sequences keep candidates engaged. AI agents handle the admin so your team handles the relationships.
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
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Semantic candidate matching", desc: "Match candidates to new roles from your existing database in seconds. The more placements you make, the smarter the matching gets." },
              { title: "Automated outreach at scale", desc: "Multi-channel sequences that personalise every message. Run 10 outreach campaigns simultaneously without writing 10 times the messages." },
              { title: "Job change alerts", desc: "Know when your placed contractors or candidates move roles. Re-engage at the right time with context already in the CRM." },
              { title: "High-volume pipeline management", desc: "Manage hundreds of candidates across dozens of job orders with bulk actions, filtered views, and automated stage progression." },
              { title: "Phone and email finder", desc: "Find verified contact data for candidates and hiring managers automatically. Keep your outreach lists clean and current." },
              { title: "Team performance analytics", desc: "Track submission rates, fill rates, time-to-placement, and revenue per recruiter. Identify what's working and where the pipeline is stalling." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-[15px] font-semibold text-fg mb-2">{f.title}</h3>
                <p className="text-[13px] leading-relaxed text-fg-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[480px] mx-auto mb-10">
            See Shamma for staffing.
          </h2>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
            Book a Demo <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
