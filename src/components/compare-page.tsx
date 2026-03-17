import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

export interface CompareRow {
  criteria: string;
  shamma: string;
  competitor: string;
}

export interface ComparePageProps {
  competitorName: string;
  competitorSlug: string;
  h1: string;
  directAnswer: string;
  competitorSummary: string;
  shammaSummary: string;
  comparisonRows: CompareRow[];
  chooseShamma: string[];
  chooseCompetitor: string[];
  testimonial: { quote: string; name: string; title: string; company: string; migratedFrom: string };
  faqs: { q: string; a: string }[];
  updatedDate: string;
}

export function ComparePage(props: ComparePageProps) {
  const {
    competitorName, h1, directAnswer, comparisonRows,
    chooseShamma, chooseCompetitor, testimonial, faqs, updatedDate,
  } = props;

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="inline-flex items-center gap-2 text-[12px] text-fg-muted mb-8">
            <Link href="/" className="hover:text-fg transition-colors">Home</Link>
            <span className="text-fg-faint">/</span>
            <Link href="/compare" className="hover:text-fg transition-colors">Compare</Link>
            <span className="text-fg-faint">/</span>
            <span>vs {competitorName}</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[11px] text-fg-faint">Updated: {updatedDate}</span>
          </div>
          <h1 className="animate-fade-up max-w-[780px] text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg">
            {h1}
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[600px] text-[16px] leading-relaxed text-fg-secondary">
            {directAnswer}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Compare Live in a Demo <ArrowRight size={14} />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg mb-10">
            Shamma vs {competitorName}: side by side
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-bg-secondary">
                  <th className="px-6 py-4 text-[13px] font-semibold text-fg-muted w-[220px]">Criteria</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-brand-light">Shamma</th>
                  <th className="px-6 py-4 text-[13px] font-semibold text-fg-muted">{competitorName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonRows.map((row) => (
                  <tr key={row.criteria} className="hover:bg-card transition-colors">
                    <td className="px-6 py-4 text-[13px] font-medium text-fg-secondary">{row.criteria}</td>
                    <td className="px-6 py-4 text-[13px] text-fg">{row.shamma}</td>
                    <td className="px-6 py-4 text-[13px] text-fg-muted">{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* When to choose */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-[16px] font-bold text-fg mb-5">When to choose Shamma</h2>
              <ul className="space-y-3">
                {chooseShamma.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] text-fg-secondary">
                    <Check size={14} className="text-fg-muted flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-[16px] font-bold text-fg mb-5">When {competitorName} may suit you better</h2>
              <ul className="space-y-3">
                {chooseCompetitor.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] text-fg-secondary">
                    <X size={14} className="text-fg-faint flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-[720px]">
            <div className="inline-flex items-center rounded-full border border-border px-3 py-1 text-[11px] font-medium text-fg-muted mb-6">
              Migrated from {testimonial.migratedFrom}
            </div>
            <p className="text-[clamp(1.25rem,2.5vw,1.75rem)] leading-relaxed text-fg mb-6">&quot;{testimonial.quote}&quot;</p>
            <div>
              <p className="text-[14px] font-semibold text-fg">{testimonial.name}</p>
              <p className="text-[13px] text-fg-muted">{testimonial.title}, {testimonial.company}</p>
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
                Common questions.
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
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[480px] mx-auto mb-5">
            See Shamma vs {competitorName} in a live demo.
          </h2>
          <p className="text-[15px] text-fg-secondary mb-10">We&apos;ll run both platforms side by side and answer every comparison question live.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
            Book a Comparison Demo <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
