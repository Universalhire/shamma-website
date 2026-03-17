import type { Metadata } from "next";
import { ComparePage } from "@/components/compare-page";

export const metadata: Metadata = {
  title: "Shamma vs Loxo: Which Recruitment CRM Wins in 2026? | Shamma",
  description: "Shamma vs Loxo: transparent pricing vs opaque Professional tier, MCP Server support Loxo lacks, and semantic search at every plan level. Compare side by side.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function ShammavsLoxo() {
  return (
    <ComparePage
      competitorName="Loxo"
      competitorSlug="loxo"
      h1="Shamma vs Loxo: Which Recruitment CRM Wins in 2026?"
      directAnswer="Loxo offers a compelling free tier and strong brand narrative. Shamma matches Loxo's AI depth, adds MCP Server support, and publishes full pricing without requiring a sales call. For agencies moving beyond Loxo's free or Basic tiers, Shamma offers more transparency and a faster migration path."
      competitorSummary="Strong free tier and talent intelligence features. Professional plan pricing requires a sales conversation."
      shammaSummary="Full AI platform at published pricing. MCP Server included. White-glove migration in 7 days."
      comparisonRows={[
        { criteria: "Pricing", shamma: "Core $69/user, Agency $119/user, all published", competitor: "Free tier, Basic $169/user, Professional: 'Let's chat'" },
        { criteria: "AI features at base paid tier", shamma: "7 AI agents from $119/user/month", competitor: "Basic tier has no AI agents. Professional (unpublished price) adds AI." },
        { criteria: "Candidate search", shamma: "Semantic (vector embeddings, all plans)", competitor: "Natural language search on Professional tier only" },
        { criteria: "MCP Server", shamma: "Yes (industry first)", competitor: "Not available" },
        { criteria: "Migration", shamma: "White-glove, 7 days, included from Agency plan", competitor: "Paid migration support" },
        { criteria: "Pricing transparency", shamma: "All plans published", competitor: "Professional and Enterprise require sales contact" },
        { criteria: "Free tier", shamma: "14-day trial, no credit card", competitor: "Free tier (1 user, limited features)" },
        { criteria: "Vertical pages", shamma: "Agencies, executive search, staffing", competitor: "9 vertical pages including healthcare, nursing" },
      ]}
      chooseShamma={[
        "You want to know what you'll pay before you get on a sales call",
        "You need AI features at the standard paid tier, not locked behind a premium plan",
        "MCP Server connectivity to external AI agents is part of your workflow strategy",
        "You're moving from Loxo Basic or Free and need a clear upgrade path",
        "Semantic search at every plan level is important for your database reuse",
      ]}
      chooseCompetitor={[
        "You want to start for free with a single recruiter before committing",
        "You're in a healthcare or nursing vertical where Loxo has deep specialisation",
        "You're already trained on Loxo Professional and the switch cost is high",
      ]}
      testimonial={{
        quote: "Loxo's pricing model frustrated us from day one. We were on Basic, but everything useful was on Professional, which they wouldn't give us a number for. Shamma published every price. We knew exactly what we'd pay. That alone made the decision easy.",
        name: "Tom Brennan",
        title: "Managing Director",
        company: "Northgate Executive Search",
        migratedFrom: "Loxo",
      }}
      faqs={[
        { q: "Is Shamma more expensive than Loxo?", a: "Loxo Basic is $169/user/month. Shamma Agency is $119/user/month and includes all 7 AI agents that Loxo only offers on its unpublished Professional plan. For AI feature parity, Shamma is likely cheaper." },
        { q: "Does Shamma have Loxo Source?", a: "Yes. Shamma Source discovers net-new candidates from public sources based on your active job orders, equivalent to Loxo Source. It is included in the Agency plan." },
        { q: "How long does migration from Loxo take?", a: "7 days for most agencies. Shamma's migration team handles the export from Loxo, full record import, and team training." },
        { q: "Does Shamma have natural language search like Loxo?", a: "Shamma goes further: it uses vector embeddings for semantic search, not natural language parsing. The result is more accurate candidate matching from your historical database." },
        { q: "Does Loxo have MCP Server support?", a: "No. As of March 2026, Shamma is the only recruitment CRM with native MCP Server support." },
      ]}
      updatedDate="March 2026"
    />
  );
}
