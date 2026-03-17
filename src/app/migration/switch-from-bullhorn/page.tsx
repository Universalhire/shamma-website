import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Switch from Bullhorn to Shamma | Bullhorn Alternative",
  description: "Switch from Bullhorn in 7 days. Shamma offers transparent pricing, sub-100ms performance, semantic candidate search, and free white-glove migration. No hidden fees.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://shamma.ai" },
        { "@type": "ListItem", "position": 2, "name": "Migration", "item": "https://shamma.ai/migration" },
        { "@type": "ListItem", "position": 3, "name": "Switch from Bullhorn", "item": "https://shamma.ai/migration/switch-from-bullhorn" }
      ]
    },
    {
      "@type": "HowTo",
      "name": "How to switch from Bullhorn to Shamma in 7 days",
      "step": [
        { "@type": "HowToStep", "position": 1, "name": "Book a migration call", "text": "We map your Bullhorn data structure and confirm the export format." },
        { "@type": "HowToStep", "position": 2, "name": "Export your data", "text": "We provide the exact Bullhorn export guide. Your team runs the export in under an hour." },
        { "@type": "HowToStep", "position": 3, "name": "Shamma imports your records", "text": "Our migration team imports candidates, contacts, companies, and job history with full data integrity." },
        { "@type": "HowToStep", "position": 4, "name": "Configuration and setup", "text": "We configure your pipeline stages, templates, automations, and user permissions." },
        { "@type": "HowToStep", "position": 5, "name": "Team onboarding and training", "text": "Live training session for your entire team. Most teams are fully operational within the session." },
        { "@type": "HowToStep", "position": 6, "name": "Go live", "text": "Your team starts working in Shamma. Bullhorn is decommissioned." }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does it take to switch from Bullhorn to Shamma?",
          "acceptedAnswer": { "@type": "Answer", "text": "7 days for most agencies. The migration includes data mapping, full record import, configuration, and team training." }
        },
        {
          "@type": "Question",
          "name": "Will I lose any data when I migrate from Bullhorn?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. Shamma's migration team maps every Bullhorn field before importing. Candidates, contacts, companies, job history, notes, and attachments are all preserved." }
        },
        {
          "@type": "Question",
          "name": "Is migration from Bullhorn free?",
          "acceptedAnswer": { "@type": "Answer", "text": "White-glove migration is included on the Agency plan and above. There are no separate migration fees." }
        },
        {
          "@type": "Question",
          "name": "Can I keep my Bullhorn subscription during the migration?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. We recommend keeping both running in parallel for the 7-day migration window. Once your team is trained and live in Shamma, you cancel Bullhorn." }
        },
        {
          "@type": "Question",
          "name": "What does Shamma cost compared to Bullhorn?",
          "acceptedAnswer": { "@type": "Answer", "text": "Shamma publishes transparent seat-based pricing. Bullhorn requires a sales call and typically costs $99-$250+ per user after add-ons. See shamma.ai/pricing for current Shamma rates." }
        }
      ]
    }
  ]
};

const comparison = [
  { criteria: "Pricing model", shamma: "Transparent, seat-based, published", bullhorn: "Quote-based, hidden add-ons" },
  { criteria: "UI performance", shamma: "Sub-100ms (React frontend)", bullhorn: "\"Nightmarishly slow\" on new hardware" },
  { criteria: "AI features", shamma: "Native, embeddings-based, included", bullhorn: "Separate modules, extra cost" },
  { criteria: "Resume parsing", shamma: "High accuracy, structured output", bullhorn: "\"Wall of text\" - widespread complaint" },
  { criteria: "Migration support", shamma: "7-day guided, white-glove", bullhorn: "Minimal, largely self-serve" },
  { criteria: "Support model", shamma: "Human-first, direct access", bullhorn: "Forum / virtual service" },
  { criteria: "MCP Server", shamma: "Yes (industry first)", bullhorn: "No" },
  { criteria: "Candidate search", shamma: "Semantic (meaning-level)", bullhorn: "Keyword only" },
];

const painPoints = [
  { quote: "Nightmarishly slow on a brand new $5K MacBook.", source: "G2 review, 2025" },
  { quote: "Resume parsing turns structured PDFs into an unreadable wall of text.", source: "Reddit r/Recruitment, 2025" },
  { quote: "Nearly impossible to get direct support. You get deferred to forums.", source: "Capterra review, 2025" },
  { quote: "Implementation fees and integration costs were completely misrepresented.", source: "G2 review, 2026" },
  { quote: "Licensing costs continuously increase without adding any value.", source: "Reddit r/staffing, 2026" },
];

const faqs = [
  { q: "How long does it take to switch from Bullhorn to Shamma?", a: "7 days for most agencies. The migration includes data mapping, full record import, configuration, and team training." },
  { q: "Will I lose any data when I migrate?", a: "No. Shamma's migration team maps every Bullhorn field before importing. Candidates, contacts, companies, job history, notes, and attachments are all preserved." },
  { q: "Is migration free?", a: "White-glove migration is included on the Agency plan and above. No separate migration fees." },
  { q: "Can I keep Bullhorn running during migration?", a: "Yes. We recommend running both in parallel for the 7-day window. Once your team is live in Shamma, you cancel Bullhorn." },
  { q: "What does Shamma cost compared to Bullhorn?", a: "Shamma publishes transparent seat-based pricing. Bullhorn requires a sales call and typically costs $99-$250+ per user after add-ons. See our pricing page for current rates." },
];

export default function SwitchFromBullhorn() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex items-center gap-2 text-[12px] text-fg-muted mb-8">
            <Link href="/" className="hover:text-fg transition-colors">Home</Link>
            <span className="text-fg-faint">/</span>
            <span>Switch from Bullhorn</span>
          </div>

          <h1 className="animate-fade-up max-w-[760px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            You&apos;ve Outgrown Bullhorn. Here&apos;s the Exit Ramp.
          </h1>

          <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
            Bullhorn is the most-complained-about recruitment CRM in 2026. Users report slow performance, opaque pricing, poor resume parsing, and near-impossible support access. Shamma is the AI-native alternative: transparent pricing, sub-100ms performance, semantic candidate matching, and white-glove migration from Bullhorn in 7 days.
          </p>

          <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Start Your Switch <ArrowRight size={14} />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg hover:border-fg-faint">
              See Pricing
            </Link>
          </div>

          <div className="animate-fade-up delay-5 mt-10 flex flex-wrap gap-5">
            {["7-day migration", "White-glove data import", "Zero data loss guarantee", "Team training included"].map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-[13px] text-fg-muted">
                <Check size={13} className="text-fg-faint" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pain points */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">What Bullhorn users say</p>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg max-w-[480px] mb-12">
            From public reviews and recruitment forums.
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {painPoints.map((p) => (
              <div key={p.quote} className="rounded-xl border border-border bg-card p-6">
                <p className="text-[15px] leading-relaxed text-fg mb-4">&quot;{p.quote}&quot;</p>
                <p className="text-[12px] text-fg-muted">{p.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">Side by side</p>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-10">
            Shamma vs Bullhorn
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-bg-secondary">
                  <th className="px-6 py-4 text-[13px] font-semibold text-fg-muted w-[200px]">Criteria</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-brand-light">Shamma</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-fg-muted">Bullhorn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparison.map((row) => (
                  <tr key={row.criteria} className="hover:bg-card transition-colors">
                    <td className="px-6 py-4 text-[13px] font-medium text-fg-secondary">{row.criteria}</td>
                    <td className="px-6 py-4 text-[13px] text-fg">
                      <span className="flex items-start gap-2">
                        <Check size={14} className="text-fg-muted mt-0.5 flex-shrink-0" />
                        {row.shamma}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-fg-muted">
                      <span className="flex items-start gap-2">
                        <X size={14} className="text-fg-faint mt-0.5 flex-shrink-0" />
                        {row.bullhorn}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How-to migration steps */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">The process</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-4">
                How to switch from Bullhorn in 7 days.
              </h2>
              <p className="text-[14px] leading-relaxed text-fg-muted">
                Our migration team has handled 50+ Bullhorn migrations. The process is the same every time.
              </p>
            </div>
            <div className="space-y-0 divide-y divide-border">
              {[
                { step: "01", title: "Book a migration call", desc: "We map your Bullhorn data structure and confirm the export format." },
                { step: "02", title: "Export your data", desc: "We provide the exact Bullhorn export guide. Your team runs the export in under an hour." },
                { step: "03", title: "Shamma imports your records", desc: "Our migration team imports candidates, contacts, companies, and job history with full data integrity." },
                { step: "04", title: "Configuration and setup", desc: "We configure your pipeline stages, templates, automations, and user permissions to match how your team works." },
                { step: "05", title: "Team onboarding and training", desc: "Live training session for your entire team. Most teams are fully operational within the session." },
                { step: "06", title: "Go live", desc: "Your team starts working in Shamma. You cancel Bullhorn. Done." },
              ].map((s) => (
                <div key={s.step} className="flex gap-6 py-6 first:pt-0">
                  <span className="text-[13px] font-mono text-fg-faint flex-shrink-0 mt-0.5">{s.step}</span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-fg mb-1">{s.title}</h3>
                    <p className="text-[13px] leading-relaxed text-fg-muted">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">FAQ</p>
              <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-fg">
                Migration questions answered.
              </h2>
            </div>
            <div className="divide-y divide-border">
              {faqs.map((faq) => (
                <div key={faq.q} className="py-5 first:pt-0">
                  <h3 className="text-[15px] font-semibold text-fg mb-2">{faq.q}</h3>
                  <p className="text-[14px] leading-relaxed text-fg-secondary">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg max-w-[540px] mx-auto mb-5">
            Start your switch from Bullhorn today.
          </h2>
          <p className="text-[16px] text-fg-secondary max-w-[400px] mx-auto mb-10">
            Book a 30-minute migration call. We&apos;ll confirm your data structure and give you a firm go-live date.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
            Book Migration Call <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
