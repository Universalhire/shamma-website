import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SequenceAutomationMockup } from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "Recruitment Outreach Sequences | Shamma",
  description:
    "Shamma Sequences automates multi-channel outreach across email, LinkedIn, and SMS so recruiters spend less time writing and more time moving conversations forward.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const steps = [
  { n: "01", title: "Select a segment", desc: "Choose a candidate pool by job order, skill set, location, or any CRM filter. Or start with a single candidate." },
  { n: "02", title: "Choose or build a sequence", desc: "Pick from a library of proven agency templates, or build your own step-by-step cadence with custom timing and channels." },
  { n: "03", title: "Set personalisation tokens", desc: "Shamma pulls name, role, company, shared connections, and mutual context directly from the CRM record. Every message reads as individual, not broadcast." },
  { n: "04", title: "Activate", desc: "Shamma handles the cadence and channel logic. Messages go out at the configured intervals, on the configured channels." },
  { n: "05", title: "Review replies in Unibox", desc: "All responses land in your Unibox. The AI flags warm replies so your team focuses on the conversations that matter." },
];

const channelDetails = [
  {
    ch: "Email",
    desc: "Personalised email steps with subject lines, message blocks, and timing that pull directly from the CRM.",
  },
  {
    ch: "LinkedIn",
    desc: "Coordinate connection requests, InMail, and follow-up steps without losing the rest of the conversation context.",
  },
  {
    ch: "SMS",
    desc: "Use text steps when candidates are more likely to respond there, while still keeping the cadence in one system.",
  },
];

export default function ProductSequences() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="animate-fade-up inline-block rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand-light mb-6">
                Sequences and Outreach
              </span>
              <h1 className="animate-fade-up delay-1 max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg">
                Reach more candidates without turning the team into copywriters.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 max-w-[580px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma Sequences automates outreach across email, LinkedIn, and
                SMS using live CRM context. Recruiters spend less time writing
                the same follow-up again and again, and more time responding when
                the right candidates engage.
              </p>
              <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
                  See Sequences Live <ArrowRight size={14} />
                </Link>
                <Link href="/pricing" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
                  View Pricing
                </Link>
              </div>
              <div className="animate-fade-up delay-4 mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  { stat: "60%+", label: "response lift" },
                  { stat: "3-4 hrs", label: "saved each week" },
                  { stat: "3 channels", label: "one cadence" },
                ].map((item) => (
                  <div key={item.stat} className="rounded-[24px] border border-border bg-card px-4 py-4">
                    <p className="text-[1.6rem] font-medium tracking-tight text-fg">{item.stat}</p>
                    <p className="mt-1 text-[12px] text-fg-muted">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <SequenceAutomationMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">How it works</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg max-w-[460px]">
                Five steps from segment to conversation.
              </h2>
              <p className="mt-5 text-[14px] leading-relaxed text-fg-secondary max-w-[420px]">
                The point is not just automation. It is consistency. Every step
                should feel connected to the job, the candidate, and the next
                action the recruiter needs to take.
              </p>
            </div>

            <div className="space-y-0 divide-y divide-border rounded-[24px] border border-border bg-card p-6">
              {steps.map((step) => (
                <div key={step.n} className="flex gap-6 py-6 first:pt-0 last:pb-0">
                  <span className="text-[13px] font-mono text-fg-faint flex-shrink-0 mt-0.5">{step.n}</span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg mb-1">{step.title}</h3>
                    <p className="text-[13px] leading-relaxed text-fg-muted">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">
                Channel mix
              </p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg max-w-[500px]">
                Three channels. One coordinated cadence.
              </h2>
            </div>
            <p className="max-w-[420px] text-[14px] leading-relaxed text-fg-secondary">
              Every channel should work as part of the same recruiter motion,
              not as another disconnected outbound tool.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {channelDetails.map((channel) => (
              <div key={channel.ch} className="rounded-[24px] border border-border bg-card p-6">
                <h3 className="text-[17px] font-semibold text-fg mb-3">{channel.ch}</h3>
                <p className="text-[13px] leading-relaxed text-fg-muted">{channel.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="rounded-[32px] border border-border bg-card/80 px-6 py-12 md:px-10">
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[520px] mx-auto mb-5">
              See Sequences in a live demo.
            </h2>
            <p className="text-[15px] text-fg-secondary mb-10 max-w-[420px] mx-auto">
              See how Shamma coordinates outreach across channels without losing
              the recruiter voice or the CRM context.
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
