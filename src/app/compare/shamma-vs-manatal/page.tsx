import type { Metadata } from "next";
import { ComparePage } from "@/components/compare-page";

export const metadata: Metadata = {
  title: "Shamma vs Manatal: Which Recruitment CRM Wins in 2026? | Shamma",
  description: "Shamma vs Manatal: deeper AI, semantic search, and MCP Server vs Manatal's $15/user entry price. See which fits your agency's needs in 2026.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function ShammavsManatal() {
  return (
    <ComparePage
      competitorName="Manatal"
      competitorSlug="manatal"
      h1="Shamma vs Manatal: Which Recruitment CRM Wins in 2026?"
      directAnswer="Manatal is a fast-growing budget CRM at $15/user/month with solid AI matching for simple use cases. Shamma is built for agencies that need deeper AI intelligence, semantic search, and the capability to handle complex executive search mandates. For growing agencies outgrowing Manatal, Shamma is the natural next step."
      competitorSummary="Budget-friendly ATS and CRM starting at $15/user/month. Good for simple hiring workflows. Limited depth for complex agency search."
      shammaSummary="Premium-for-mid-market CRM with semantic search, 7 AI agents, and MCP Server. Built for complex agency workflows."
      comparisonRows={[
        { criteria: "Pricing", shamma: "$69/user/month (Core), $119/user/month (Agency)", competitor: "$15/user/month (Professional), $35/user/month (Enterprise)" },
        { criteria: "AI candidate matching", shamma: "Semantic vector embeddings (OpenAI)", competitor: "Keyword AI matching" },
        { criteria: "AI agents", shamma: "7 purpose-built agents (notetaker, source, outreach, etc.)", competitor: "Basic AI features, no dedicated agent framework" },
        { criteria: "Candidate search depth", shamma: "Meaning-level search across full history", competitor: "Keyword and filter-based search" },
        { criteria: "Executive search support", shamma: "Branded submissions, retained pipeline, MCP briefings", competitor: "Basic pipeline management" },
        { criteria: "MCP Server", shamma: "Yes (industry first)", competitor: "No" },
        { criteria: "Migration support", shamma: "White-glove, 7 days, included", competitor: "Self-serve import" },
        { criteria: "Sequences and outreach", shamma: "Multi-channel automation with AI personalisation", competitor: "Basic email sequences" },
      ]}
      chooseShamma={[
        "Your agency handles complex executive search or retained mandates",
        "You need semantic search to recover ROI from years of accumulated candidate data",
        "You want 7 AI agents that handle specific recruitment workflows",
        "Your team has outgrown Manatal's depth and needs a platform that scales",
        "MCP Server connectivity to external AI agents matters to your workflow",
      ]}
      chooseCompetitor={[
        "You're a small agency with simple hiring workflows and budget is the primary constraint",
        "You're just starting out and want a low-cost platform to learn CRM basics",
        "You primarily do high-volume contingency search with simple pipelines",
      ]}
      testimonial={{
        quote: "Manatal was fine when we were small. As soon as we moved into executive search, we needed the depth Manatal couldn't provide. Shamma's semantic search recovered 20 relevant candidates from our old database for our first CFO search. We placed one of them.",
        name: "Isabelle Chan",
        title: "Partner",
        company: "Peak Executive Search",
        migratedFrom: "Manatal",
      }}
      faqs={[
        { q: "Is Shamma worth the premium over Manatal?", a: "For agencies doing complex search with accumulated databases, yes. Shamma's semantic search alone typically recovers candidates from historical data that pay back the price difference within the first month." },
        { q: "Can I migrate from Manatal to Shamma?", a: "Yes. Shamma's migration team handles the export from Manatal and full record import. Most Manatal migrations complete in 5-7 days." },
        { q: "Does Shamma have Manatal's social media enrichment?", a: "Yes. Shamma enriches candidate profiles with LinkedIn data, company information, and contact details automatically." },
        { q: "Is Shamma suitable for in-house teams?", a: "Shamma is optimised for external recruiting agencies. For in-house teams with simple pipelines, Manatal may be sufficient." },
        { q: "What's the main AI difference between Shamma and Manatal?", a: "Manatal uses keyword-based AI matching. Shamma uses OpenAI vector embeddings for semantic search that understands the meaning of profiles, not just the words on them. The difference is measurable in candidate quality per search." },
      ]}
      updatedDate="March 2026"
    />
  );
}
