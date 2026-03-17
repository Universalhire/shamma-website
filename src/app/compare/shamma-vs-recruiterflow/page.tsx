import type { Metadata } from "next";
import { ComparePage } from "@/components/compare-page";

export const metadata: Metadata = {
  title: "Shamma vs Recruiterflow: Which Wins in 2026? | Shamma",
  description: "Shamma vs Recruiterflow compared: semantic search, MCP Server, and pricing. See which recruitment CRM fits your agency in 2026.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function ShammavsRecruiterflow() {
  return (
    <ComparePage
      competitorName="Recruiterflow"
      competitorSlug="recruiterflow"
      h1="Shamma vs Recruiterflow: Which Recruitment CRM Wins in 2026?"
      directAnswer="Recruiterflow is a well-established ATS and CRM with AIRA AI agents at $119/user/month. Shamma matches it on price, adds semantic candidate search and MCP Server support, and offers white-glove migration. For agencies that prioritise AI depth and database intelligence, Shamma has the technical edge."
      competitorSummary="Established agency ATS and CRM with AIRA AI agents and strong organic content. Pricing from $119/user/month."
      shammaSummary="AI-native CRM with semantic search and MCP Server at the same price point, plus free migration."
      comparisonRows={[
        { criteria: "Price (comparable plan)", shamma: "$119/user/month (Agency, all AI included)", competitor: "$119/user/month (Platform). AIRA plan price not published" },
        { criteria: "Candidate search", shamma: "Semantic (vector embeddings)", competitor: "Keyword-based with AIRA overlay" },
        { criteria: "AI agents", shamma: "7 agents, all included in Agency plan", competitor: "AIRA agents on separate AIRA plan (price undisclosed)" },
        { criteria: "MCP Server", shamma: "Yes (industry first)", competitor: "Not available" },
        { criteria: "Migration support", shamma: "White-glove, 7 days, included", competitor: "Self-serve free or paid white-glove (6-8 weeks)" },
        { criteria: "Pricing transparency", shamma: "Platform and Agency plans published", competitor: "AIRA plan requires demo" },
        { criteria: "UI performance", shamma: "Sub-100ms React frontend", competitor: "Some users report glitchiness" },
        { criteria: "Free trial", shamma: "14 days", competitor: "Not standard" },
      ]}
      chooseShamma={[
        "You want semantic candidate search that understands meaning, not just keywords",
        "You want all AI features included at a published price point",
        "You need MCP Server to connect your CRM to external AI agents",
        "You want migration handled in 7 days, not 6-8 weeks",
        "You want pricing certainty without a demo-gate on the AI plan",
      ]}
      chooseCompetitor={[
        "You rely on Recruiterflow's blog content and templates ecosystem",
        "You already have a team trained on Recruiterflow and switching cost is high",
        "Recruiterflow's AIRA agents cover your specific automation workflows exactly",
      ]}
      testimonial={{
        quote: "We compared Recruiterflow and Shamma side by side. The semantic search was the deciding factor. Recruiterflow uses keyword search with an AI layer. Shamma runs embeddings at the database level. For us, that difference in candidate recovery justified the switch immediately.",
        name: "Danielle Park",
        title: "Founder",
        company: "Summit Talent Group",
        migratedFrom: "Recruiterflow",
      }}
      faqs={[
        { q: "Is Shamma more expensive than Recruiterflow?", a: "The comparable Agency plan is the same price: $119/user/month. Recruiterflow's AIRA plan (which adds AI agents) does not publish pricing. Shamma includes all 7 AI agents in the Agency plan at $119." },
        { q: "Does Shamma have the same AI features as Recruiterflow AIRA?", a: "Shamma includes 7 AI agents: candidate matching, notetaker, sourcing, job change alerts, outreach, research, and contact finder. Recruiterflow AIRA includes similar features but on a separate, demo-gated plan." },
        { q: "How long does migration from Recruiterflow take?", a: "7 days. Shamma handles the data export, import, configuration, and training. Recruiterflow's white-glove migration is paid and takes 6-8 weeks." },
        { q: "Does Shamma have the content resources Recruiterflow has?", a: "Shamma's blog and resource library is growing rapidly. For agency-specific automation guides and recruiting playbooks, see shamma.ai/resources." },
        { q: "What's the main technical difference between Shamma and Recruiterflow AI?", a: "Recruiterflow uses keyword search with AI features layered on top. Shamma uses OpenAI vector embeddings at the database level for semantic matching. The difference is measurable in candidate recovery from your existing database." },
      ]}
      updatedDate="March 2026"
    />
  );
}
