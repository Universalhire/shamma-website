import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Database,
  MessagesSquare,
  Search,
} from "lucide-react";
import {
  HeroProductMockup,
  PipelineWorkspaceMockup,
  ProofBoardMockup,
  SearchInsightMockup,
  SequenceAutomationMockup,
  WorkflowBridgeMockup,
} from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "Recruitment CRM for Agencies | Shamma",
  description: "Shamma gives growing recruitment teams one workflow for CRM, ATS, search, outreach, and AI follow-up. Reuse more candidates, move faster, and replace the fragmented stack.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://shamma.ai/#org",
      name: "Shamma",
      url: "https://shamma.ai",
      logo: "https://shamma.ai/logo.png",
      sameAs: [
        "https://twitter.com/shammaai",
        "https://linkedin.com/company/shammaai",
      ],
      description:
        "AI-native recruitment CRM for 3-50 seat agencies. Replaces fragmented tools with semantic search, AI agents, and transparent pricing.",
    },
    {
      "@type": "WebSite",
      "@id": "https://shamma.ai/#website",
      url: "https://shamma.ai",
      name: "Shamma",
      publisher: { "@id": "https://shamma.ai/#org" },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What makes Shamma different from Bullhorn?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shamma uses OpenAI vector embeddings for semantic candidate search, delivers sub-100ms UI performance on a React frontend, and publishes transparent seat-based pricing. Bullhorn uses keyword-only search, is widely reported as slow, and requires a sales call for pricing.",
          },
        },
        {
          "@type": "Question",
          name: "Does Shamma replace my entire recruitment tech stack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Shamma replaces your CRM, ATS, outreach tool, and sourcing tool in one platform. Every plan includes CRM, ATS, pipeline management, and workflow automation.",
          },
        },
        {
          "@type": "Question",
          name: "How does Shamma AI candidate matching work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shamma converts every candidate profile into a vector embedding using OpenAI models. When you search, the query is also embedded and matched against your database by meaning, not just keywords. Results return in under 100ms.",
          },
        },
        {
          "@type": "Question",
          name: "Is Shamma suitable for executive search firms?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Shamma includes branded candidate submission decks, multi-client pipeline management, and semantic search that surfaces relevant profiles across your historical database for retained search mandates.",
          },
        },
        {
          "@type": "Question",
          name: "How long does migration from Bullhorn take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shamma's migration team completes the full switch from Bullhorn in 7 days. This includes data mapping, import of candidates, contacts, companies, and job history, plus team training.",
          },
        },
      ],
    },
  ],
};

const faqs = [
  {
    q: "What makes Shamma different from Bullhorn?",
    a: "Shamma uses OpenAI vector embeddings for semantic candidate search, delivers sub-100ms UI performance, and publishes transparent seat-based pricing. Bullhorn uses keyword-only search, is widely reported as slow, and requires a sales call for pricing.",
  },
  {
    q: "Does Shamma replace my entire recruitment tech stack?",
    a: "Yes. Shamma replaces your CRM, ATS, outreach tool, and sourcing tool in one platform. Every plan includes CRM, ATS, pipeline management, and workflow automation.",
  },
  {
    q: "How does Shamma AI candidate matching work?",
    a: "Shamma converts every candidate profile into a vector embedding using OpenAI models. When you search, Shamma matches by meaning, not keywords. Results return in under 100ms against your entire historical database.",
  },
  {
    q: "Is Shamma suitable for executive search firms?",
    a: "Yes. Shamma includes branded candidate submission decks, multi-client pipeline management, and semantic search that surfaces relevant profiles across your historical database for retained mandates.",
  },
  {
    q: "How long does migration from Bullhorn take?",
    a: "Shamma's migration team completes the full switch from Bullhorn in 7 days. This includes data mapping, import of all records, configuration, and team training.",
  },
];

const features = [
  {
    label: "AI agents",
    heading: "Seven assistants for the admin recruiters hate.",
    body: "Note-taking, sourcing, job change alerts, outreach help, and profile enrichment all run inside the same workflow.",
    href: "/product/ai",
    icon: Bot,
  },
  {
    label: "CRM and ATS",
    heading: "Keep every candidate, client, and job in one place.",
    body: "A single workspace for pipeline, notes, submissions, and follow-up. No jumping between five tools to move one search forward.",
    href: "/product/crm",
    icon: Database,
  },
  {
    label: "Sequences",
    heading: "Automate follow-up without losing the personal touch.",
    body: "Build email, LinkedIn, and SMS outreach from live CRM context so your team writes less and still sounds sharp.",
    href: "/product/sequences",
    icon: MessagesSquare,
  },
  {
    label: "Semantic search",
    heading: "Reuse more of the database you already paid to build.",
    body: "Search by intent, not just exact phrasing, so past candidates become active pipeline again.",
    href: "/product/semantic-search",
    icon: Search,
  },
  {
    label: "MCP Server",
    heading: "Bring Shamma into the AI tools your team already uses.",
    body: "Connect live CRM data to Claude, ChatGPT, and other agents without exporting reports or copying notes by hand.",
    href: "/product/mcp-server",
    icon: BriefcaseBusiness,
  },
];

const platformStories = [
  {
    label: "Candidate reuse",
    heading: "Search your whole database like it already knows the brief.",
    body: "Legacy systems make recruiters search for exact words. Shamma helps teams find the right people by fit, background, and context, so more placements start with candidates you already know.",
    points: [
      "Recover missed candidates from past searches",
      "Move from job brief to shortlist faster",
      "Cut the need for manual trawling and duplicate sourcing",
    ],
    href: "/product/semantic-search",
    cta: "See semantic search",
    mockup: SearchInsightMockup,
  },
  {
    label: "One workspace",
    heading: "Run search, pipeline, client work, and follow-up in one operating system.",
    body: "The best recruitment teams do not want more tabs. They want one view of the candidate, the client, the role, and the next action. Shamma keeps the desk moving without the stack getting in the way.",
    points: [
      "Candidates, contacts, companies, and jobs stay in sync",
      "Every update lands in the same shared system",
      "Teams spend less time chasing context across tools",
    ],
    href: "/product/crm",
    cta: "Explore CRM and ATS",
    mockup: PipelineWorkspaceMockup,
  },
  {
    label: "Follow-up that ships",
    heading: "Keep conversations moving without writing every message from scratch.",
    body: "Sequences and AI assistants help recruiters stay consistent, personalised, and fast. The work still feels human. The admin no longer eats the day.",
    points: [
      "Use live CRM data to personalise every touchpoint",
      "Coordinate email, LinkedIn, and SMS in one sequence",
      "Spot warm replies quickly and keep momentum up",
    ],
    href: "/product/sequences",
    cta: "See sequences",
    mockup: SequenceAutomationMockup,
  },
];

const trustBar = [
  "Sterling Search",
  "Meridian Partners",
  "Pacific Recruitment",
  "Vertex Staffing",
  "Nova Talent",
  "Apex Search",
];

const testimonials = [
  {
    quote:
      "We cut time-to-hire by 50% in the first quarter after switching from Bullhorn. The semantic search alone recovered candidates we didn't know we had.",
    name: "Sarah Chen",
    title: "Managing Director",
    company: "Apex Talent Group",
    metric: "50% reduction in time-to-hire",
  },
  {
    quote:
      "Migrating from Bullhorn took 6 days. The support team mapped everything perfectly. We didn't lose a single record.",
    name: "James Okafor",
    title: "Founder",
    company: "Meridian Search Partners",
    metric: "6-day migration from Bullhorn",
  },
  {
    quote:
      "We went from five tools to one. Shamma replaced our CRM, email tool, and LinkedIn sourcing extension. Our team adapted in a week.",
    name: "Priya Nair",
    title: "Head of Operations",
    company: "Pacific Recruitment Co",
    metric: "5 tools replaced with 1",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="relative overflow-hidden pt-40 pb-24 md:pt-52 md:pb-32 grid-bg noise">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <Link
                href="/migration/switch-from-bullhorn"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-[12px] text-fg-muted transition-colors hover:text-fg mb-8"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-light inline-block" />
                Migrating from Bullhorn? We handle the full switch in 7 days.
                <ChevronRight size={11} />
              </Link>

              <h1 className="animate-fade-up max-w-[760px] text-[clamp(2.9rem,7vw,5.2rem)] font-medium leading-[1.02] tracking-[-0.04em] text-fg">
                Stop Fighting Your CRM. Start Placing.
              </h1>

              <p className="animate-fade-up delay-2 mt-6 max-w-[560px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma gives growing recruitment teams one workflow for CRM, ATS,
                search, outreach, and follow-up. Reuse more candidates, move
                faster on live roles, and spend less of the week stitching tools
                together.
              </p>

              <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80"
                >
                  Get a Demo <ArrowRight size={14} />
                </Link>
                <Link
                  href="/product/ai"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg hover:border-fg-faint"
                >
                  See How It Works
                </Link>
              </div>

              <div className="animate-fade-up delay-4 mt-10 grid gap-3 sm:grid-cols-2">
                {[
                  "Bullhorn switch in 7 days",
                  "Built for 3-50 seat agencies",
                  "One workflow instead of five tools",
                  "AI that helps recruiters move faster",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-border bg-card/70 px-4 py-3 text-[13px] text-fg-secondary"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="animate-fade-up delay-5 mt-10 flex flex-wrap items-center gap-6 text-[12px] text-fg-muted">
                {[
                  "No setup fees",
                  "Migration in 7 days",
                  "Cancel any time",
                  "MCP Server included",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <Check size={12} className="text-fg-faint" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <HeroProductMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border py-8">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[12px] text-fg-muted uppercase tracking-[0.24em] mb-4">
                Trusted by agencies across 12 countries
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {trustBar.map((name) => (
                  <div
                    key={name}
                    className="rounded-full border border-border bg-card px-4 py-2 text-[12px] font-medium tracking-[0.18em] uppercase text-fg-faint"
                  >
                    {name}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                "Recruiter-first support",
                "Fewer tabs. Faster placements.",
                "Built for modern agency teams",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-border px-4 py-2 text-[12px] text-fg-secondary"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 md:py-44">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-8">
                The problem
              </p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.12] tracking-[-0.03em] text-fg">
                The fragmented stack is costing you placements.
              </h2>
              <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-fg-secondary">
                Recruiters are tired of slow legacy systems, duplicate admin, and
                bolt-ons that never quite talk to each other. The result is more
                sourcing from scratch, less candidate reuse, and a team that
                spends too much time managing the toolset.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  trigger: "Add more bolt-ons?",
                  result:
                    "Scattered data, duplicate notes, and a team that keeps context in tabs instead of in the system.",
                },
                {
                  trigger: "Upgrade your legacy CRM?",
                  result:
                    "You still get slow search, clunky workflows, and a product that feels built for a pre-AI way of working.",
                },
                {
                  trigger: "Try another AI-first tool?",
                  result:
                    "The AI looks new, but the workflow still feels bolted on. The recruiter still carries the admin burden.",
                },
              ].map((card) => (
                <div
                  key={card.trigger}
                  className="rounded-[24px] border border-border bg-card p-6"
                >
                  <p className="text-[13px] font-semibold text-fg mb-3">
                    {card.trigger}
                  </p>
                  <p className="text-[13px] leading-relaxed text-fg-muted">
                    {card.result}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
            <div>
              <div className="rounded-3xl border border-brand-subtle bg-brand-subtle p-6 md:p-8">
                <p className="text-[13px] font-semibold text-brand-light mb-3">
                  The Shamma answer
                </p>
                <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-fg">
                  One system. One workflow. Less admin between brief and
                  placement.
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-fg-secondary">
                  Shamma is built for recruiters who want the stack to disappear
                  into the background. CRM, ATS, search, sequences, and AI
                  assistants all work in the same flow, so the team spends more
                  time on conversations and less time herding tools.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "Keep candidate, client, and job context in one place",
                    "Surface better-fit candidates faster",
                    "Let follow-up and note-taking happen in the background",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-[13px] text-fg"
                    >
                      <Check size={13} className="text-brand-light" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <WorkflowBridgeMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-28 md:py-36">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-16">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">
              The platform
            </p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] text-fg max-w-[620px]">
              A product system for search firms that want more momentum and less
              busywork.
            </h2>
          </div>

          <div className="space-y-24">
            {platformStories.map((story, index) => {
              const Mockup = story.mockup;

              return (
                <div
                  key={story.heading}
                  className="grid gap-12 lg:grid-cols-2 lg:items-center"
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                    <Mockup />
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint">
                      {story.label}
                    </p>
                    <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em] text-fg max-w-[560px]">
                      {story.heading}
                    </h3>
                    <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-fg-secondary">
                      {story.body}
                    </p>
                    <div className="mt-6 space-y-3">
                      {story.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-3 text-[14px] text-fg-secondary"
                        >
                          <span className="mt-1 h-2 w-2 rounded-full bg-brand-light" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={story.href}
                      className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-[13px] font-medium text-fg-secondary transition-colors hover:text-fg hover:border-fg-faint"
                    >
                      {story.cta} <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-24 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <Link
                key={feature.label}
                href={feature.href}
                className="group rounded-[24px] border border-border bg-card p-6 transition-all hover:bg-card-hover hover:border-fg-faint"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-brand-subtle bg-brand-subtle text-brand-light mb-5">
                  <feature.icon size={18} />
                </span>
                <span className="inline-block rounded-full border border-brand-subtle bg-brand-subtle px-2.5 py-0.5 text-[11px] font-semibold text-brand-light mb-4">
                  {feature.label}
                </span>
                <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-fg mb-2">
                  {feature.heading}
                </h3>
                <p className="text-[14px] leading-relaxed text-fg-muted mb-5">
                  {feature.body}
                </p>
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-fg-muted transition-colors group-hover:text-fg">
                  Learn more <ArrowRight size={11} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-28 md:py-36 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">
                Proof and outcomes
              </p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg max-w-[560px]">
                The pitch is simple: less tool friction, more recruiter output.
              </h2>
              <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-fg-secondary">
                The strongest signals in this category are speed, candidate
                reuse, support, and lower admin drag. Shamma leans into all
                four, which is why the story reads more like operating leverage
                than software sprawl.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { stat: "50%", label: "Average reduction in time-to-hire" },
                  { stat: "7 days", label: "Migration from Bullhorn, fully guided" },
                  { stat: "60%+", label: "Higher response rates with Sequences" },
                  { stat: "3-4 hrs", label: "Saved per recruiter per week" },
                ].map((item) => (
                  <div
                    key={item.stat}
                    className="rounded-[24px] border border-border bg-card p-5"
                  >
                    <p className="text-[clamp(1.9rem,4vw,2.8rem)] font-medium tracking-tight text-fg">
                      {item.stat}
                    </p>
                    <p className="mt-1 text-[13px] text-fg-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/customers"
                className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-[13px] font-medium text-fg-secondary transition-colors hover:text-fg hover:border-fg-faint"
              >
                See customer stories <ArrowRight size={13} />
              </Link>
            </div>

            <div className="space-y-4">
              <ProofBoardMockup />
              <div className="grid gap-4 md:grid-cols-3">
                {testimonials.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-[24px] border border-border bg-card p-6"
                  >
                    <div className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-fg-muted mb-4">
                      {t.metric}
                    </div>
                    <p className="text-[14px] leading-relaxed text-fg-secondary mb-5">
                      &quot;{t.quote}&quot;
                    </p>
                    <div>
                      <p className="text-[13px] font-semibold text-fg">{t.name}</p>
                      <p className="text-[12px] text-fg-muted">
                        {t.title}, {t.company}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-28 md:py-36">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">
                FAQ
              </p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-fg">
                Frequently asked questions
              </h2>
            </div>
            <div className="divide-y divide-border">
              {faqs.map((faq) => (
                <div key={faq.q} className="py-6 first:pt-0">
                  <h3 className="text-[15px] font-semibold text-fg mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-fg-secondary">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-28 md:py-36">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="rounded-[32px] border border-border bg-card/80 px-6 py-12 text-center md:px-10 md:py-14">
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg max-w-[700px] mx-auto">
              Ready to replace your CRM and make more placements?
            </h2>
            <p className="mt-5 text-[16px] text-fg-secondary max-w-[460px] mx-auto">
              Book a 30-minute demo. We&apos;ll show you the full platform and
              answer your migration questions live.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80"
              >
                Book a 30-Minute Demo <ArrowRight size={14} />
              </Link>
              <Link
                href="/migration/switch-from-bullhorn"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-7 py-3 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg hover:border-fg-faint"
              >
                Switching from Bullhorn?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
