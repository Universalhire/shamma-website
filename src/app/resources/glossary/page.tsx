import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recruitment and AI Glossary | Shamma",
  description: "Definitions for recruitment CRM, ATS, semantic search, vector embeddings, MCP Server, AI notetaker, time-to-hire, and 25 more recruitment and AI terms.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "name": "Recruitment and AI Glossary",
  "description": "Key terms in recruitment technology, AI, and agency operations.",
  "url": "https://shamma.ai/resources/glossary",
  "hasDefinedTerm": [
    { "@type": "DefinedTerm", "name": "ATS", "description": "Applicant Tracking System. Software that manages job applications and candidate pipelines through the hiring process." },
    { "@type": "DefinedTerm", "name": "CRM", "description": "Candidate Relationship Management (in recruitment context). Software for managing relationships with candidates, clients, and contacts." },
    { "@type": "DefinedTerm", "name": "Semantic Search", "description": "A search method that understands the meaning of a query, not just the keywords. In recruitment, semantic search finds candidates by contextual meaning rather than exact text matches." },
    { "@type": "DefinedTerm", "name": "Vector Embeddings", "description": "A numerical representation of text that captures semantic meaning. Used in AI systems to compare how similar two pieces of text are by meaning." },
    { "@type": "DefinedTerm", "name": "MCP", "description": "Model Context Protocol. An open standard that allows AI systems like Claude and ChatGPT to connect directly to external data sources." },
  ]
};

const terms = [
  {
    letter: "A",
    entries: [
      { term: "ATS (Applicant Tracking System)", def: "Software that manages job applications and candidate movement through a hiring pipeline. In an agency context, an ATS tracks candidates across multiple client job orders simultaneously." },
      { term: "AI Notetaker", def: "An AI agent that joins calls (phone, Zoom, Teams), transcribes the conversation, and produces a structured summary. A good AI notetaker also updates CRM fields automatically from call content." },
      { term: "AI Recruitment Agents", def: "Autonomous AI systems that handle specific recruitment tasks without human intervention. Examples: a sourcing agent that finds new candidates, a notetaker that captures call summaries, an outreach agent that personalises messages." },
    ]
  },
  {
    letter: "C",
    entries: [
      { term: "Candidate Reuse Rate", def: "The percentage of placements that come from candidates already in your database, rather than net-new candidates sourced externally. A high candidate reuse rate indicates strong database value. Semantic search directly improves this metric." },
      { term: "CRM (Recruitment CRM)", def: "Candidate Relationship Management software. In the recruitment context, a CRM manages relationships with candidates, clients, and contacts, including conversation history, notes, and pipeline tracking." },
    ]
  },
  {
    letter: "J",
    entries: [
      { term: "Job Change Alert", def: "A notification triggered when a candidate in your database changes jobs. Used for re-engagement: candidates who just changed roles are often open to new conversations. Shamma's Job Change Alert agent monitors your entire database automatically." },
    ]
  },
  {
    letter: "M",
    entries: [
      { term: "MCP (Model Context Protocol)", def: "An open standard that allows AI systems like Claude and ChatGPT to connect directly to external data sources via a secure, structured interface. Shamma is the first recruitment CRM with native MCP Server support." },
      { term: "MCP Server", def: "A server that implements the MCP standard, exposing data from an application to AI agents. Shamma's MCP Server exposes your recruitment database to Claude, ChatGPT, and any MCP-compatible AI agent." },
      { term: "Multi-channel Outreach", def: "A recruitment outreach strategy that coordinates messages across multiple channels (email, LinkedIn, SMS) in a single coordinated sequence. Improves response rates compared to single-channel outreach." },
    ]
  },
  {
    letter: "P",
    entries: [
      { term: "Placement Velocity", def: "The speed at which an agency converts job orders into placed candidates. Measured in days from job order receipt to placement. A key performance metric for recruitment agencies." },
    ]
  },
  {
    letter: "R",
    entries: [
      { term: "Recruitment CRM", def: "Software specifically designed for managing recruitment relationships, as distinct from a sales CRM. Includes candidate tracking, client relationship management, and job order management in a single platform." },
      { term: "Recruitment Operating System", def: "A category term for all-in-one recruitment platforms that replace multiple point solutions (CRM, ATS, email tool, sourcing tool) with a unified platform. Shamma is built as a recruitment operating system." },
    ]
  },
  {
    letter: "S",
    entries: [
      { term: "Semantic Search", def: "A search method that understands the meaning of a query, not just the keywords. In recruitment, semantic search finds candidates by contextual relevance: searching 'commercial director' returns 'head of sales', 'VP revenue', and 'business development lead' as well as exact matches." },
      { term: "Semantic Candidate Matching", def: "Using vector embeddings to match candidates to job requirements by meaning. A candidate described as 'commercial director with new business focus' matches a job requiring 'head of sales with hunter mentality', even with no shared keywords." },
      { term: "Sequences (Outreach Sequences)", def: "A series of pre-configured messages across one or more channels (email, LinkedIn, SMS) sent to a candidate or list of candidates on a defined schedule. Sequences automate outreach while maintaining the appearance of personal communication." },
    ]
  },
  {
    letter: "T",
    entries: [
      { term: "Talent Intelligence Platform", def: "A category term for recruitment platforms that go beyond candidate tracking to provide proactive matching, market intelligence, and AI-driven insights. Positions the platform as actively generating recruitment intelligence, not just storing data." },
      { term: "Time-to-Hire", def: "The number of days between a job order being received and a candidate being placed. A primary efficiency metric for recruitment agencies. Shamma customers report an average 50% reduction in time-to-hire." },
    ]
  },
  {
    letter: "U",
    entries: [
      { term: "Unibox", def: "A unified inbox that aggregates all candidate and client communications (email, LinkedIn, SMS, phone notes) into a single feed per contact. Prevents communication history from being spread across multiple tools." },
    ]
  },
  {
    letter: "V",
    entries: [
      { term: "Vector Embeddings", def: "A numerical representation of text that captures semantic meaning. Created by running text through a large language model. Two pieces of text with similar meanings produce embeddings that are close together in mathematical space, enabling semantic comparison. Shamma uses OpenAI embeddings for all candidate matching." },
    ]
  },
  {
    letter: "W",
    entries: [
      { term: "White-glove Migration", def: "A fully managed data migration service where the provider handles the entire process: data mapping, export, import, configuration, and training. Shamma includes white-glove migration from Bullhorn, Loxo, Vincere, and any CSV export in the Agency plan." },
    ]
  },
];

export default function Glossary() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="pt-40 pb-16 md:pt-52 md:pb-20 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-block rounded-full border border-border bg-card px-3 py-1 text-[12px] text-fg-muted mb-6">Glossary</span>
          <h1 className="animate-fade-up delay-1 max-w-[680px] text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
            Recruitment and AI Glossary
          </h1>
          <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-fg-secondary">
            Plain-language definitions for the key terms in recruitment technology, AI agent workflows, and agency operations. Referenced by recruiters, agency owners, and technologists.
          </p>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-12 md:grid-cols-[200px_1fr]">
            {/* Alphabet nav */}
            <div className="hidden md:block">
              <div className="sticky top-20 flex flex-wrap gap-2">
                {terms.map((t) => (
                  <a key={t.letter} href={`#letter-${t.letter}`} className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-[13px] font-semibold text-fg-muted hover:bg-card hover:text-fg transition-colors">
                    {t.letter}
                  </a>
                ))}
              </div>
            </div>

            {/* Terms */}
            <div className="space-y-10">
              {terms.map((section) => (
                <div key={section.letter} id={`letter-${section.letter}`}>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-fg-faint mb-4">{section.letter}</p>
                  <div className="space-y-0 divide-y divide-border">
                    {section.entries.map((entry) => (
                      <div key={entry.term} className="py-5 first:pt-0">
                        <h2 className="text-[15px] font-semibold text-fg mb-2">{entry.term}</h2>
                        <p className="text-[14px] leading-relaxed text-fg-secondary">{entry.def}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
