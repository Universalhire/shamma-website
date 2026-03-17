import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Shamma | AI-Native Recruitment CRM",
  description: "Shamma is the AI-native recruitment operating system built for 3-50 seat agencies. Built in Australia. Used in 12 countries. Founded to replace the fragmented recruitment tech stack.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://shamma.ai/#org",
  "name": "Shamma",
  "url": "https://shamma.ai",
  "foundingLocation": "Australia",
  "description": "AI-native recruitment CRM for 3-50 seat agencies. Replaces fragmented tools with semantic search, AI agents, and transparent pricing.",
  "sameAs": [
    "https://twitter.com/shammaai",
    "https://linkedin.com/company/shammaai"
  ]
};

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="animate-fade-up max-w-[720px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            A New Kind of Recruitment Platform.
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
            Shamma is the AI-native recruitment operating system for 3-50 seat agencies. It replaces the fragmented stack of CRM, ATS, outreach tool, and sourcing platform with a single high-performance system built on semantic embeddings and autonomous AI agents.
          </p>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">Why Shamma exists</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
                Recruitment technology is broken.
              </h2>
              <div className="space-y-4 text-[14px] leading-relaxed text-fg-secondary">
                <p>
                  The dominant CRMs in the recruitment market were built in the 2000s and 2010s. They were designed for an era of keyword search, manual data entry, and separate tools for every workflow. They have been patched and extended ever since.
                </p>
                <p>
                  The result: agencies in 2026 operate across 5-8 tools, spend 3-4 hours per recruiter per day on admin, and sit on databases of thousands of candidates they can&apos;t effectively search.
                </p>
                <p>
                  Shamma was built from the ground up for 2026. React frontend for sub-100ms performance. PostgreSQL with vector embeddings for semantic search. AI agents at the database layer, not bolted on as a feature.
                </p>
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">What we believe</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-6">
                Opinionated about how recruitment software should work.
              </h2>
              <div className="space-y-5">
                {[
                  { point: "Pricing should be published", desc: "No agency should have to book a sales call to find out what a product costs. Shamma publishes all prices on the website." },
                  { point: "AI should be native, not bolted on", desc: "Adding a ChatGPT prompt layer to a keyword-search database is not AI. Shamma runs embeddings at the database level." },
                  { point: "Migration should take days, not months", desc: "Shamma migrates agencies from Bullhorn, Loxo, and Vincere in 7 days. The process is the same every time." },
                  { point: "Performance should be non-negotiable", desc: "Sub-100ms search. No loading wheels. No 'please wait' on a platform you pay for monthly." },
                ].map((item) => (
                  <div key={item.point} className="flex gap-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-light flex-shrink-0 mt-2" />
                    <div>
                      <p className="text-[14px] font-semibold text-fg">{item.point}</p>
                      <p className="text-[13px] leading-relaxed text-fg-muted mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { stat: "12+", label: "Countries" },
              { stat: "50%", label: "Avg time-to-hire reduction" },
              { stat: "7 days", label: "Migration from any CRM" },
              { stat: "2026", label: "Founded" },
            ].map((item) => (
              <div key={item.stat} className="rounded-xl border border-border bg-card p-6">
                <p className="text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-tight text-fg">{item.stat}</p>
                <p className="text-[13px] text-fg-muted mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">Built in Australia</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-4">
                Australian-built. Used worldwide.
              </h2>
            </div>
            <div className="space-y-4 text-[14px] leading-relaxed text-fg-secondary">
              <p>
                Shamma is built in Australia by a team that understands recruitment at the agency level. Our team has worked with hundreds of agencies across Australia, the UK, Europe, and North America.
              </p>
              <p>
                We built Shamma because we kept seeing the same problem: good agencies running bad tools. Slow, expensive, fragmented. We built what we wanted to see exist.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[480px] mx-auto mb-5">
            See what we&apos;ve built.
          </h2>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Book a Demo <ArrowRight size={14} />
            </Link>
            <Link href="/customers" className="inline-flex items-center gap-1.5 rounded-full border border-border px-7 py-3 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
              See Customer Stories
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
