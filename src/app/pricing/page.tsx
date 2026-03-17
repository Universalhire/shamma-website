import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PricingStackMockup } from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "Pricing Built for Growing Agencies | Shamma",
  description:
    "Transparent pricing for agencies that want one workflow for CRM, ATS, search, outreach, and AI follow-up. No add-ons, no hidden fees, and migration support included.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://shamma.ai" },
        { "@type": "ListItem", position: 2, name: "Pricing", item: "https://shamma.ai/pricing" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is there a free trial?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Shamma offers a 14-day free trial on the Core and Agency plans. No credit card required to start.",
          },
        },
        {
          "@type": "Question",
          name: "Can I migrate my data from Bullhorn?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. White-glove migration from Bullhorn, Loxo, Vincere, and any CSV-based export is included on the Agency plan and above.",
          },
        },
        {
          "@type": "Question",
          name: "Do prices increase after year 1?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No automatic increases. Your rate stays fixed for the duration of your plan. Any pricing changes are communicated 90 days in advance.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if I need to add more seats?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Additional seats are added at your current per-user rate, pro-rated to your billing cycle. No minimum seat increases.",
          },
        },
      ],
    },
  ],
};

const plans = [
  {
    name: "Core",
    fit: "For lean teams replacing a basic CRM and ATS stack.",
    price: "$69",
    period: "/user/month",
    billing: "billed annually",
    description: "Everything a recruiting team needs to run a fast desk without layering on extra tools.",
    cta: "Start free trial",
    ctaHref: "https://app.shamma.ai/signup",
    featured: false,
    features: [
      "Full CRM: candidates, contacts, companies",
      "ATS: pipeline management, job orders",
      "Drag-and-drop pipeline with custom stages",
      "Email and calendar sync",
      "Basic workflow automation (10 recipes)",
      "CSV import and standard data export",
      "Team collaboration and shared views",
      "Standard support (email, 24h response)",
    ],
  },
  {
    name: "Agency",
    fit: "For growing agencies that want search, outreach, and AI in one workflow.",
    price: "$119",
    period: "/user/month",
    billing: "billed annually",
    description: "The full Shamma platform with AI assistants, search, and outreach built into the daily workflow.",
    cta: "Start free trial",
    ctaHref: "https://app.shamma.ai/signup",
    featured: true,
    features: [
      "Everything in Core, plus:",
      "Shamma Match: semantic candidate search",
      "Shamma Notetaker: AI call transcription",
      "Shamma Source: candidate discovery",
      "Job Change Alerts",
      "Outreach Agent and Sequences",
      "Phone and Email Finder",
      "Advanced automation (unlimited recipes)",
      "White-glove migration from Bullhorn/Loxo",
      "Priority support (live chat and phone)",
    ],
  },
  {
    name: "Elite",
    fit: "For larger firms that need deeper control, reporting, and support.",
    price: "Custom",
    period: "",
    billing: "for larger teams",
    description: "For agencies with 20+ seats that need custom AI configs, deeper reporting, and a tighter support model.",
    cta: "Talk to sales",
    ctaHref: "/contact",
    featured: false,
    features: [
      "Everything in Agency, plus:",
      "MCP Server integration",
      "Advanced BI and custom reporting",
      "Custom AI model configurations",
      "SSO and SAML",
      "SOC 2 Type II compliance",
      "Dedicated account manager",
      "Custom SLA with guaranteed response times",
      "Onboarding workshop (on-site or remote)",
    ],
  },
];

const compareRows = [
  {
    feature: "CRM and ATS",
    core: "Included",
    agency: "Included",
    elite: "Included",
  },
  {
    feature: "Semantic search",
    core: "Basic search",
    agency: "Full semantic matching",
    elite: "Full semantic matching",
  },
  {
    feature: "AI assistants",
    core: "Not included",
    agency: "All core agents",
    elite: "Custom agent setup",
  },
  {
    feature: "Migration support",
    core: "Self-serve import",
    agency: "White-glove migration",
    elite: "White-glove + onboarding",
  },
];

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes. Shamma offers a 14-day free trial on the Core and Agency plans. No credit card required.",
  },
  {
    q: "Can I migrate my data from Bullhorn?",
    a: "Yes. White-glove migration from Bullhorn, Loxo, Vincere, and any CSV-based export is included on the Agency plan and above.",
  },
  {
    q: "What's included in the migration support?",
    a: "Our migration team handles data mapping, full record import (candidates, contacts, companies, job history, notes), pipeline configuration, and a live team training session.",
  },
  {
    q: "Do prices increase after year 1?",
    a: "No automatic increases. Your rate stays fixed for the duration of your plan. Any pricing changes are communicated 90 days in advance.",
  },
  {
    q: "What happens if I need to add more seats?",
    a: "Additional seats are added at your current per-user rate, pro-rated to your billing cycle.",
  },
];

export default function Pricing() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="pt-40 pb-20 md:pt-52 md:pb-28 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <h1 className="animate-fade-up text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg max-w-[680px]">
                Pricing built for agencies that want one stack, not five tools.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 max-w-[540px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma offers transparent, seat-based pricing for teams that want CRM, ATS, search, outreach, and AI follow-up working inside the same system. No add-ons. No hidden setup costs. No pricing maze.
              </p>
              <div className="animate-fade-up delay-3 mt-8 flex flex-wrap gap-3">
                {[
                  "No add-ons",
                  "No hidden fees",
                  "14-day free trial",
                  "Migration support included on Agency",
                ].map((item) => (
                  <div key={item} className="rounded-full border border-border bg-card px-4 py-2 text-[12px] text-fg-secondary">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <PricingStackMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-[28px] border p-8 flex flex-col ${
                  plan.featured
                    ? "border-fg-faint bg-card-hover"
                    : "border-border bg-card"
                }`}
              >
                {plan.featured && (
                  <div className="inline-flex items-center rounded-full bg-brand-subtle border border-brand-subtle px-2.5 py-0.5 text-[11px] font-semibold text-brand-light mb-4 self-start">
                    Most popular
                  </div>
                )}
                <p className="text-[12px] uppercase tracking-[0.18em] text-fg-faint">
                  {plan.name}
                </p>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-tight text-fg leading-none">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-[14px] text-fg-muted mb-1">{plan.period}</span>
                  )}
                </div>
                {plan.billing && <p className="text-[12px] text-fg-muted mt-1">{plan.billing}</p>}
                <p className="mt-4 text-[13px] font-medium text-fg">{plan.fit}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-fg-muted border-t border-border pt-4">
                  {plan.description}
                </p>
                <Link
                  href={plan.ctaHref}
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-all ${
                    plan.featured
                      ? "bg-accent text-accent-fg hover:opacity-80"
                      : "border border-border text-fg hover:bg-card-hover hover:border-fg-faint"
                  }`}
                >
                  {plan.cta} <ArrowRight size={13} />
                </Link>
                <ul className="mt-6 space-y-2.5 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2 text-[13px] ${
                        feature.endsWith(":")
                          ? "font-semibold text-fg mt-3 first:mt-0"
                          : "text-fg-secondary"
                      }`}
                    >
                      {!feature.endsWith(":") && (
                        <Check size={13} className="text-fg-muted flex-shrink-0 mt-0.5" />
                      )}
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              {
                title: "Migration support",
                body: "Move from Bullhorn, Loxo, or Vincere with guided mapping, import, and onboarding.",
              },
              {
                title: "No pricing maze",
                body: "The monthly rate is clear. You do not need a call just to know what the platform costs.",
              },
              {
                title: "Support that helps",
                body: "Agency and Elite teams get a faster support path when the desk needs an answer quickly.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[24px] border border-border bg-card p-5">
                <p className="text-[14px] font-semibold text-fg">{item.title}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-[28px] border border-border bg-card">
            <div className="grid gap-4 border-b border-border px-6 py-5 md:grid-cols-[0.95fr_2.05fr] md:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-2">
                  Plan comparison
                </p>
                <h2 className="text-[1.6rem] font-medium tracking-[-0.02em] text-fg">
                  Pick the plan that matches how your desk runs today.
                </h2>
              </div>
              <p className="text-[14px] leading-relaxed text-fg-secondary">
                Core covers the fundamentals. Agency is built for teams that want search, outreach, and AI support inside the same daily workflow. Elite adds deeper control for larger firms.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead>
                  <tr className="border-b border-border bg-bg-secondary">
                    <th className="px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
                      Core
                    </th>
                    <th className="px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-light">
                      Agency
                    </th>
                    <th className="px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-fg-faint">
                      Elite
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[14px]">
                  {compareRows.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-6 py-4 font-medium text-fg">{row.feature}</td>
                      <td className="px-6 py-4 text-fg-secondary">{row.core}</td>
                      <td className="px-6 py-4 text-fg">{row.agency}</td>
                      <td className="px-6 py-4 text-fg-secondary">{row.elite}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 rounded-[28px] border border-border bg-card p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-[14px] font-semibold text-fg">Comparing to Bullhorn?</p>
              <p className="text-[13px] text-fg-muted mt-1 max-w-[720px]">
                Bullhorn typically runs $99-$250+ per user per month after add-ons, with opaque pricing and no published rates. Shamma&apos;s Agency plan includes the workflow most teams actually need to operate day to day.
              </p>
            </div>
            <Link
              href="/compare/shamma-vs-bullhorn"
              className="flex-shrink-0 inline-flex items-center gap-1.5 text-[13px] font-medium text-fg border border-border rounded-full px-4 py-2 hover:bg-card-hover transition-colors whitespace-nowrap"
            >
              See full comparison <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">FAQ</p>
              <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-fg">
                Pricing questions.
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

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="rounded-[32px] border border-border bg-card/80 px-6 py-12 md:px-10">
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-fg max-w-[520px] mx-auto mb-5">
              Start your 14-day free trial.
            </h2>
            <p className="text-[15px] text-fg-secondary mb-10 max-w-[430px] mx-auto">
              No credit card required. Full platform access from day one.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="https://app.shamma.ai/signup"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80"
              >
                Start Free Trial <ArrowRight size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-7 py-3 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
