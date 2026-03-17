import type { Metadata } from "next";
import { ComparePage } from "@/components/compare-page";

export const metadata: Metadata = {
  title: "Shamma vs Vincere: Which Recruitment CRM Wins in 2026? | Shamma",
  description: "Shamma vs Vincere: modern AI-native CRM vs Vincere's global staffing platform. Compare pricing, AI features, semantic search, and migration support.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function ShammavsVincere() {
  return (
    <ComparePage
      competitorName="Vincere"
      competitorSlug="vincere"
      h1="Shamma vs Vincere: Which Recruitment CRM Wins in 2026?"
      directAnswer="Vincere is a global staffing and recruitment platform with multi-currency support, positioned for international firms. Shamma is built for depth of AI intelligence and modern performance. For agencies prioritising AI capability and database intelligence over multi-region compliance infrastructure, Shamma is the stronger choice."
      competitorSummary="Global staffing platform with multi-currency, multi-language support. Custom pricing from around $108-$125/user/month."
      shammaSummary="AI-native CRM with semantic search, 7 AI agents, and MCP Server. Transparent pricing from $69/user/month."
      comparisonRows={[
        { criteria: "Pricing model", shamma: "Transparent, published from $69/user/month", competitor: "Custom quotes, typically $108-$125/user/month" },
        { criteria: "Candidate search", shamma: "Semantic (vector embeddings)", competitor: "Keyword-based search" },
        { criteria: "AI agents", shamma: "7 built-in agents (all key recruitment workflows)", competitor: "Limited AI features, no dedicated agent framework" },
        { criteria: "Multi-currency support", shamma: "Single currency per workspace", competitor: "Multi-currency, multi-language" },
        { criteria: "MCP Server", shamma: "Yes (industry first)", competitor: "No" },
        { criteria: "UI performance", shamma: "Sub-100ms React frontend", competitor: "Legacy architecture, some performance issues reported" },
        { criteria: "Migration support", shamma: "White-glove, 7 days, included from Agency plan", competitor: "Managed onboarding, custom timeline" },
        { criteria: "Free trial", shamma: "14 days, no credit card", competitor: "Demo-only" },
      ]}
      chooseShamma={[
        "Your agency operates primarily in one currency and one language",
        "AI depth and semantic candidate matching are your primary priorities",
        "You want transparent pricing and a 14-day trial before committing",
        "You need migration completed in 7 days, not a multi-week onboarding",
        "MCP Server for AI agent integration is on your roadmap",
      ]}
      chooseCompetitor={[
        "Your agency operates across multiple countries with different currencies and compliance requirements",
        "You need multi-language support for candidates and clients in different regions",
        "Your enterprise staffing operations require Vincere's specific compliance frameworks",
      ]}
      testimonial={{
        quote: "Vincere was solid for our international work, but we found we were spending too much time on admin that Shamma handles automatically. The AI notetaker alone saved our team 2 hours a day. The semantic search was the bonus we didn't expect.",
        name: "Robert Hughes",
        title: "CEO",
        company: "Vertex Staffing",
        migratedFrom: "Vincere",
      }}
      faqs={[
        { q: "Is Shamma cheaper than Vincere?", a: "Vincere typically costs $108-$125/user/month on custom contracts. Shamma's Agency plan is $119/user/month with all AI agents included and published pricing, making comparison straightforward." },
        { q: "Can Shamma handle multi-currency requirements?", a: "Shamma currently operates with single-currency workspaces. For agencies with complex multi-currency staffing operations, Vincere may have a structural advantage." },
        { q: "How long does migration from Vincere take?", a: "7 days for standard Vincere migrations. Shamma's team maps the Vincere data structure and handles the full import." },
        { q: "Does Shamma have Vincere's reporting features?", a: "Shamma includes recruiter performance dashboards and placement velocity reporting. For enterprise-grade BI, the Elite plan includes advanced analytics." },
        { q: "What is the main AI difference between Shamma and Vincere?", a: "Vincere has limited AI capabilities. Shamma includes 7 built-in AI agents and semantic search using OpenAI vector embeddings, a fundamentally different technical approach to candidate matching." },
      ]}
      updatedDate="March 2026"
    />
  );
}
