import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  AgentsConsoleMockup,
  SearchInsightMockup,
  SequenceAutomationMockup,
} from "@/components/marketing-mockups";

export const metadata: Metadata = {
  title: "AI Recruitment Agents | Shamma",
  description:
    "Shamma's AI agents handle sourcing, note-taking, outreach, job change alerts, and candidate matching inside the same recruiter workflow.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://shamma.ai" },
        { "@type": "ListItem", position: 2, name: "Product", item: "https://shamma.ai/product" },
        { "@type": "ListItem", position: 3, name: "AI and Agents", item: "https://shamma.ai/product/ai" },
      ],
    },
    {
      "@type": "Product",
      name: "Shamma AI Agents",
      description:
        "Seven purpose-built AI agents for recruitment: semantic candidate matching, call note-taking, candidate sourcing, job change alerts, outreach personalisation, pre-call research, and phone/email finding.",
      brand: { "@type": "Brand", name: "Shamma" },
      url: "https://shamma.ai/product/ai",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How is Shamma AI different from Bullhorn's AI?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bullhorn's AI features are separate add-on modules that cost extra. Shamma's AI agents are built into the platform at the database layer using OpenAI vector embeddings, not keyword matching. Every Shamma Agency plan user gets all seven agents included.",
          },
        },
        {
          "@type": "Question",
          name: "Does Shamma AI replace recruiters?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Shamma's agents handle the administrative work: note-taking, data entry, contact finding, and candidate matching. Recruiters focus on relationships, client calls, and placements. The average Shamma user saves 3-4 hours per week on admin.",
          },
        },
        {
          "@type": "Question",
          name: "What data does Shamma AI use to match candidates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shamma converts every candidate profile in your database into a vector embedding using OpenAI models. The embedding captures the semantic meaning of the profile, not just keywords. When you search, the query is embedded and matched by meaning.",
          },
        },
        {
          "@type": "Question",
          name: "Can I control which AI features are active?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Each agent can be enabled or disabled per user or per team. You control which automations run, what data the agents can access, and how results are surfaced.",
          },
        },
      ],
    },
  ],
};

const agents = [
  {
    name: "Shamma Match",
    tagline: "Semantic candidate search",
    what: "Search by fit, not just exact wording. Recruiters can describe the type of profile they want and Shamma surfaces the right people from the historical database.",
    outcome: "Find relevant candidates in seconds, not hours. Recover candidates you didn't know you had.",
  },
  {
    name: "Shamma Notetaker",
    tagline: "AI call transcription and summary",
    what: "Capture candidate calls, client calls, and internal syncs without turning the recruiter into the scribe. Summaries, actions, and CRM updates stay connected to the record.",
    outcome: "Zero manual note entry. Every conversation preserved. CRM always up to date.",
  },
  {
    name: "Shamma Source",
    tagline: "Candidate discovery",
    what: "Identify net-new candidates for active searches without making the team jump into separate sourcing tools for every role.",
    outcome: "Cut sourcing time by 60%. Add new candidates to your pipeline while you sleep.",
  },
  {
    name: "Job Change Alerts",
    tagline: "Re-engagement triggers",
    what: "Spot when candidates move roles so recruiters can re-engage warm talent at the right moment instead of checking manually.",
    outcome: "Turn passive database records into active pipeline again.",
  },
  {
    name: "Outreach Agent",
    tagline: "Personalised sequence generation",
    what: "Build outreach from the job, the candidate, and the client context already in the CRM. Less writing from scratch. Better quality follow-up.",
    outcome: "Higher response rates with less writing. Agencies report 60%+ lift in candidate replies.",
  },
  {
    name: "Research Agent",
    tagline: "Pre-call company and contact intelligence",
    what: "Pull together the company and contact context a recruiter wants before a call so the prep work stops living in scattered tabs.",
    outcome: "Walk into every call prepared. No more last-minute LinkedIn scrolling.",
  },
  {
    name: "Phone and Email Finder",
    tagline: "Verified contact data",
    what: "Find contact details and place them directly into the record so the team spends less time cleaning data and more time starting conversations.",
    outcome: "Stop chasing data. Start having conversations. Average match rate: 78%.",
  },
];

const faqs = [
  {
    q: "How is Shamma AI different from Bullhorn's AI?",
    a: "Bullhorn's AI features are separate add-on modules that cost extra. Shamma's AI agents are built into the platform at the database layer using OpenAI vector embeddings, not keyword matching. Every Agency plan user gets all seven agents included.",
  },
  {
    q: "Does Shamma AI replace recruiters?",
    a: "No. Shamma's agents handle the administrative work: note-taking, data entry, contact finding, and candidate matching. Recruiters focus on relationships and placements. The average Shamma user saves 3-4 hours per week on admin.",
  },
  {
    q: "What data does Shamma AI use to match candidates?",
    a: "Shamma converts every candidate profile into a vector embedding using OpenAI models. The embedding captures semantic meaning, not just keywords. When you search, the query is embedded and matched by meaning.",
  },
  {
    q: "Can I control which AI features are active?",
    a: "Yes. Each agent can be enabled or disabled per user or per team. You control which automations run, what data the agents can access, and how results are surfaced.",
  },
];

export default function ProductAI() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex items-center gap-2 text-[12px] text-fg-muted mb-8">
            <Link href="/" className="hover:text-fg transition-colors">Home</Link>
            <span className="text-fg-faint">/</span>
            <Link href="/product/ai" className="hover:text-fg transition-colors">AI and Agents</Link>
          </div>

          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="animate-fade-up inline-block rounded-full border border-brand-subtle bg-brand-subtle px-3 py-1 text-[12px] font-medium text-brand-light mb-6">
                AI and Agents
              </span>
              <h1 className="animate-fade-up delay-1 max-w-[700px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg">
                Your AI recruitment team, built into the workflow.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 max-w-[580px] text-[17px] leading-relaxed text-fg-secondary">
                Shamma&apos;s AI agents are built for the work recruiters wish they
                could offload: note-taking, search, sourcing, outreach support,
                re-engagement triggers, and data cleanup. The goal is not to
                replace recruiters. It is to give them more time for the work
                that actually moves placements forward.
              </p>
              <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
                  See All AI Agents in Action <ArrowRight size={14} />
                </Link>
                <Link href="/pricing" className="inline-flex items-center gap-1.5 rounded-full border border-border px-6 py-2.5 text-[14px] font-medium text-fg-secondary transition-colors hover:text-fg">
                  View Pricing
                </Link>
              </div>
              <div className="animate-fade-up delay-4 mt-8 flex flex-wrap gap-3">
                {[
                  "7 agents included on Agency",
                  "3-4 hours saved per recruiter per week",
                  "Search, notes, and follow-up in one system",
                ].map((item) => (
                  <div key={item} className="rounded-full border border-border bg-card px-4 py-2 text-[12px] text-fg-secondary">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <AgentsConsoleMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">The agents</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg max-w-[560px]">
                Seven agents. One for every workflow recruiters should not be doing manually.
              </h2>
            </div>
            <p className="max-w-[420px] text-[14px] leading-relaxed text-fg-secondary">
              Each agent is narrow by design. Instead of one vague assistant that
              tries to do everything, Shamma gives the team specialised helpers
              for the tasks that slow the desk down.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {agents.map((agent, index) => (
              <div
                key={agent.name}
                className={`rounded-[24px] border p-6 transition-colors ${
                  index % 3 === 1
                    ? "border-fg-faint bg-card-hover"
                    : "border-border bg-card"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-faint">
                      Agent 0{index + 1}
                    </p>
                    <h3 className="mt-2 text-[17px] font-semibold text-fg">{agent.name}</h3>
                    <p className="text-[12px] text-fg-muted mt-1">{agent.tagline}</p>
                  </div>
                </div>
                <p className="text-[13px] leading-relaxed text-fg-secondary mb-4">{agent.what}</p>
                <div className="rounded-[20px] bg-bg-secondary border border-border-subtle px-4 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-faint mb-2">
                    Outcome
                  </p>
                  <p className="text-[13px] text-fg">{agent.outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">How it works</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg mb-6">
                Not a GPT wrapper. A workflow that understands recruiter context.
              </h2>
              <p className="text-[14px] leading-relaxed text-fg-muted mb-6">
                Most &quot;AI recruitment tools&quot; still behave like keyword
                search with a chatbot layered on top. Shamma is different because
                the candidate record, the search, and the follow-up all sit inside
                the same system.
              </p>
              <p className="text-[14px] leading-relaxed text-fg-muted mb-6">
                Every candidate profile in your database is converted into a
                vector embedding using OpenAI models. In plain recruiter terms:
                Shamma can understand role similarity, transferable background,
                and candidate fit even when the exact words are not identical.
              </p>
              <p className="text-[14px] leading-relaxed text-fg-muted">
                That means a team can search faster, reuse more of its historical
                database, and hand the repetitive next steps to AI without the
                whole experience feeling bolted on.
              </p>
            </div>

            <div className="space-y-5">
              <SearchInsightMockup />
              <div className="overflow-x-auto rounded-[24px] border border-border bg-card">
                <table className="w-full text-left min-w-[640px]">
                  <thead>
                    <tr className="border-b border-border bg-bg-secondary">
                      <th className="px-4 py-3 text-[12px] font-semibold text-fg-muted">Query</th>
                      <th className="px-4 py-3 text-[12px] font-semibold text-fg-muted">Keyword search result</th>
                      <th className="px-4 py-3 text-[12px] font-semibold text-brand-light">Shamma semantic result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-[13px]">
                    {[
                      [
                        'Search: "sales manager"',
                        'Returns only profiles with exact text "sales manager"',
                        "Returns sales managers, commercial directors, VP Sales, business development leaders",
                      ],
                      [
                        'Search: "ex-Big 4 into SaaS"',
                        "Returns nothing (no exact match)",
                        "Returns profiles from Deloitte, PwC, KPMG now working at tech companies",
                      ],
                      [
                        'Search: "recruitment CRM expert"',
                        'Returns profiles with "CRM" in text only',
                        "Returns CRM specialists, RevOps, talent acquisition ops, Bullhorn power users",
                      ],
                    ].map(([query, keyword, semantic]) => (
                      <tr key={query}>
                        <td className="px-4 py-3 text-fg-secondary font-medium">{query}</td>
                        <td className="px-4 py-3 text-fg-muted">{keyword}</td>
                        <td className="px-4 py-3 text-fg">{semantic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <div className="space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint">From call to follow-up</p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-fg">
                Let AI handle the admin between conversation and next action.
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  {
                    step: "01",
                    title: "Capture the call",
                    body: "Notetaker records the conversation and updates the record automatically.",
                  },
                  {
                    step: "02",
                    title: "Find the next candidates",
                    body: "Match surfaces better-fit profiles from the existing database.",
                  },
                  {
                    step: "03",
                    title: "Ship the follow-up",
                    body: "Outreach Agent drafts the next touchpoint using live CRM context.",
                  },
                ].map((item) => (
                  <div key={item.step} className="rounded-[24px] border border-border bg-card p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-faint">
                      Step {item.step}
                    </p>
                    <p className="mt-3 text-[16px] font-semibold text-fg">{item.title}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-fg-secondary">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SequenceAutomationMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">FAQ</p>
              <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-fg">
                AI questions.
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
              See all seven agents in a live demo.
            </h2>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80">
              Book a Demo <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
