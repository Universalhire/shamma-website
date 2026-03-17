"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function ROICalculator() {
  const [recruiters, setRecruiters] = useState(5);
  const [currentCost, setCurrentCost] = useState(200);
  const [hoursWasted, setHoursWasted] = useState(4);
  const [avgFee, setAvgFee] = useState(15000);
  const [placements, setPlacements] = useState(2);

  const shammaCost = 119;
  const annualSavingPerUser = (currentCost - shammaCost) * 12;
  const totalAnnualSaving = annualSavingPerUser * recruiters;
  const timeRecoveredPerYear = hoursWasted * 48 * recruiters;
  const additionalPlacementsPerRecruiter = (hoursWasted / 8) * 0.3;
  const additionalPlacements = Math.round(additionalPlacementsPerRecruiter * recruiters * 12);
  const revenueUplift = additionalPlacements * avgFee;

  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
      {/* Inputs */}
      <div className="rounded-xl border border-border bg-card p-8">
        <h2 className="text-[17px] font-bold text-fg mb-6">Your agency details</h2>
        <div className="space-y-6">
          {[
            { label: "Number of recruiters", value: recruiters, min: 1, max: 100, step: 1, setter: setRecruiters },
            { label: "Current CRM cost per user / month ($)", value: currentCost, min: 0, max: 500, step: 10, setter: setCurrentCost },
            { label: "Hours / week lost to CRM admin per recruiter", value: hoursWasted, min: 0, max: 20, step: 0.5, setter: setHoursWasted },
            { label: "Average placement fee ($)", value: avgFee, min: 5000, max: 100000, step: 1000, setter: setAvgFee },
            { label: "Placements per recruiter per month", value: placements, min: 0.5, max: 20, step: 0.5, setter: setPlacements },
          ].map(({ label, value, min, max, step, setter }) => (
            <div key={label}>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[13px] font-medium text-fg-secondary">{label}</label>
                <span className="text-[14px] font-bold text-fg">{value}</span>
              </div>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => setter(Number(e.target.value))}
                className="w-full h-1.5 bg-fg-faint rounded-full appearance-none cursor-pointer accent-fg"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-brand-subtle bg-brand-subtle p-6">
          <p className="text-[12px] font-semibold uppercase tracking-widest text-brand-light mb-2">Annual cost saving</p>
          <p className="text-[clamp(2rem,5vw,3rem)] font-medium tracking-tight text-fg">{fmt(totalAnnualSaving)}</p>
          <p className="text-[13px] text-fg-secondary mt-1">vs your current stack at {fmt(currentCost)}/user/month</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-[12px] font-semibold uppercase tracking-widest text-fg-faint mb-2">Time recovered</p>
          <p className="text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-tight text-fg">{timeRecoveredPerYear.toLocaleString()} hrs/year</p>
          <p className="text-[13px] text-fg-muted mt-1">Across your team of {recruiters} recruiters</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-[12px] font-semibold uppercase tracking-widest text-fg-faint mb-2">Estimated additional placements</p>
          <p className="text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-tight text-fg">{additionalPlacements} placements/year</p>
          <p className="text-[13px] text-fg-muted mt-1">Based on time recovered and industry conversion rates</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-[12px] font-semibold uppercase tracking-widest text-fg-faint mb-2">Projected revenue uplift</p>
          <p className="text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-tight text-fg">{fmt(revenueUplift)}</p>
          <p className="text-[13px] text-fg-muted mt-1">From additional placements at {fmt(avgFee)} avg fee</p>
        </div>

        <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
          Book a Demo to Confirm Your Numbers <ArrowRight size={14} />
        </Link>
        <p className="text-[11px] text-fg-faint text-center">Estimates based on industry averages from 50+ Shamma customer transitions. Your results will vary.</p>
      </div>
    </div>
  );
}

export default function ROICalculatorPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-block rounded-full border border-border bg-card px-3 py-1 text-[12px] font-medium text-fg-muted mb-6">ROI Calculator</span>
          <h1 className="animate-fade-up delay-1 max-w-[680px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            How Much Is Your Current CRM Costing You?
          </h1>
          <p className="animate-fade-up delay-2 mt-6 max-w-[520px] text-[17px] leading-relaxed text-fg-secondary">
            Shamma&apos;s ROI calculator estimates your annual cost saving, time recovered, and projected revenue uplift from switching to Shamma. Based on real data from 50+ agency migrations.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <ROICalculator />
        </div>
      </section>

      {/* Migration CTA */}
      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Switching from Bullhorn?", desc: "White-glove data migration in 7 days. No records lost.", href: "/migration/switch-from-bullhorn", cta: "Bullhorn exit guide" },
              { title: "Switching from Loxo?", desc: "All AI agents at published pricing. Migration in 7 days.", href: "/migration/switch-from-loxo", cta: "Loxo switch guide" },
              { title: "Comparing options?", desc: "Side-by-side comparisons for every major competitor.", href: "/compare/shamma-vs-bullhorn", cta: "See all comparisons" },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-border bg-card p-6 hover:bg-card-hover transition-colors">
                <h3 className="text-[15px] font-semibold text-fg mb-2">{card.title}</h3>
                <p className="text-[13px] leading-relaxed text-fg-muted mb-4">{card.desc}</p>
                <Link href={card.href} className="inline-flex items-center gap-1 text-[13px] font-medium text-fg-muted hover:text-fg transition-colors">
                  {card.cta} <ArrowRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
