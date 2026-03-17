import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  HeroProductMockup,
  ProofBoardMockup,
} from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "Recruiting Agency Software for 3-50 Seat Agencies | Shamma",
  description:
    "Shamma is built for 3-50 seat recruiting agencies that want one workflow for CRM, ATS, search, outreach, and AI follow-up.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function RecruitingAgencies() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="animate-fade-up inline-block rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand-light mb-6">
                For Recruiting Agencies
              </span>
              <h1 className="animate-fade-up delay-1 max-w-[760px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg">
                The platform built for recruiting agencies that want to move faster without adding more tools.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 max-w-[580px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma is built for 3-50 seat agency teams that are done with
                fragmented stacks, slow search, and admin-heavy workflows. CRM,
                ATS, search, outreach, and AI support all run inside one system
                that matches the way modern desks actually work.
              </p>
              <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
                  Get a Demo <ArrowRight size={14} />
                </Link>
                <Link href="/pricing" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
                  View Pricing
                </Link>
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <HeroProductMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">
                Built for the desk
              </p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg max-w-[500px]">
                Everything the team needs. Nothing that slows it down.
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { title: "Full CRM and ATS", desc: "Manage candidates, contacts, companies, and job orders in one workflow." },
                  { title: "Semantic candidate search", desc: "Recover ROI from the historical database instead of sourcing from scratch every time." },
                  { title: "AI support in context", desc: "Notetaker, sourcing help, outreach support, and job change alerts stay connected to the workflow." },
                  { title: "White-glove migration", desc: "Switch from Bullhorn, Loxo, Vincere, or another CRM in 7 days with guided migration." },
                ].map((item) => (
                  <div key={item.title} className="rounded-[24px] border border-border bg-card p-5">
                    <h3 className="text-[15px] font-semibold text-fg mb-2">{item.title}</h3>
                    <p className="text-[13px] leading-relaxed text-fg-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <ProofBoardMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { stat: "50%", label: "Average reduction in time-to-hire" },
              { stat: "7 days", label: "Migration from any CRM" },
              { stat: "3-4 hrs", label: "Saved per recruiter per week" },
              { stat: "60%+", label: "Higher outreach response rates" },
            ].map((item) => (
              <div key={item.stat} className="rounded-[24px] border border-border bg-card p-6">
                <p className="text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-tight text-fg">{item.stat}</p>
                <p className="text-[13px] text-fg-muted mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="rounded-[32px] border border-border bg-card/80 px-6 py-12 md:px-10">
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[560px] mx-auto mb-5">
              Built for how recruiting agencies actually work.
            </h2>
            <p className="text-[15px] text-fg-secondary mb-10 max-w-[460px] mx-auto">
              See how Shamma helps agency teams replace the fragmented stack with one faster workflow.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
                Book a Demo <ArrowRight size={14} />
              </Link>
              <Link href="/migration/switch-from-bullhorn" className="inline-flex items-center gap-1.5 rounded-full border border-border px-7 py-3 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
                Switching from Bullhorn?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
