import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Features", description: "Explore Shamma's AI-powered recruitment features: smart candidate search, automated outreach sequences, pipeline management, analytics, and integrations." };

const groups = [
  { label: "Source", items: [
    { title: "AI Candidate Matching", description: "Go beyond keyword search. Shamma understands the context of a role and surfaces candidates that actually fit — factoring in skills, experience, and career trajectory." },
    { title: "Multi-Database Search", description: "Search across integrated talent databases from a single interface. No more tab-switching between platforms." },
    { title: "Profile Enrichment", description: "Automatically enrich candidate records with public data — social profiles, work history, contact details — reducing manual research time." },
    { title: "Chrome Extension", description: "Source candidates directly from LinkedIn profiles into your Shamma pipeline without leaving the browser." },
  ]},
  { label: "Engage", items: [
    { title: "Multi-channel Sequences", description: "Build multi-step, multi-channel outreach sequences across email, LinkedIn, and SMS. Sequences adapt based on candidate engagement signals." },
    { title: "AI Content Generation", description: "Generate personalised outreach messages, job descriptions, and candidate summaries powered by AI that learns your agency's tone." },
    { title: "Pipeline Management", description: "Visual kanban boards for every stage of your recruitment process. Drag-and-drop candidates through custom stages." },
  ]},
  { label: "Place", items: [
    { title: "Deals & Revenue Tracking", description: "Full deal pipeline from first brief to placement. Track fees, commissions, and revenue forecasts in real time." },
    { title: "Analytics & Reporting", description: "Track team performance, source effectiveness, time-to-fill, and pipeline velocity with built-in dashboards." },
    { title: "Integrations", description: "Connect to job boards, calendars, email providers, and HRIS systems. Shamma fits into your existing stack." },
    { title: "Built-in Dialler", description: "Call candidates directly from their record. Calls are logged, recorded, and linked automatically." },
    { title: "Multi-Tenant Security", description: "Role-based access control, organisation-level data isolation, and SOC 2-aligned security practices." },
  ]},
];

export default function FeaturesPage() {
  return (
    <>
      <section className="pt-36 pb-20 md:pt-48 md:pb-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="animate-fade-up flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand" /><span className="text-[13px] font-medium text-brand">Features</span></div>
          <h1 className="animate-fade-up delay-1 mt-6 max-w-[700px] text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1.08] tracking-[-0.03em]">Everything your agency needs</h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[520px] text-[17px] leading-relaxed text-fg-secondary">AI-powered sourcing, automated engagement, and end-to-end pipeline management — purpose-built for recruitment agencies.</p>
        </div>
      </section>
      {groups.map((g) => (
        <section key={g.label} className="border-t border-border py-20 md:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <span className="inline-flex items-center rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand">{g.label}</span>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((item) => (<div key={item.title} className="rounded-xl border border-border bg-card p-7 transition-colors hover:bg-card-hover"><h3 className="text-[15px] font-semibold tracking-tight">{item.title}</h3><p className="mt-2.5 text-[14px] leading-relaxed text-fg-muted">{item.description}</p></div>))}
            </div>
          </div>
        </section>
      ))}
      <section className="border-t border-border py-28 md:py-36">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-medium tracking-[-0.02em]">See it in action</h2>
          <p className="mx-auto mt-4 max-w-[380px] text-[16px] text-fg-secondary">Start for free or book a demo with our team.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="https://app.shamma.ai/signup" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">Get started <ArrowRight size={14} /></Link>
            <Link href="/contact" className="inline-flex items-center rounded-full border border-border px-6 py-2.5 text-[14px] font-medium transition-colors hover:bg-card-hover">Book a demo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
