import type { Metadata } from "next";
import { ComparePage } from "@/components/compare-page";

export const metadata: Metadata = {
  title: "Shamma vs Bullhorn: Which Recruitment CRM Wins in 2026? | Shamma",
  description: "Shamma vs Bullhorn: transparent pricing, sub-100ms performance, semantic search, and free migration vs quote-based costs, slow UI, and keyword-only search.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://shamma.ai" },
        { "@type": "ListItem", "position": 2, "name": "Compare", "item": "https://shamma.ai/compare" },
        { "@type": "ListItem", "position": 3, "name": "Shamma vs Bullhorn", "item": "https://shamma.ai/compare/shamma-vs-bullhorn" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is Shamma cheaper than Bullhorn?",
          "acceptedAnswer": { "@type": "Answer", "text": "Shamma publishes transparent pricing starting at $69/user/month (Core) and $119/user/month (Agency). Bullhorn does not publish pricing and requires a sales call. Bullhorn users typically report costs of $99-$250+ per user per month after add-ons and integrations." }
        },
        {
          "@type": "Question",
          "name": "Can Shamma replace Bullhorn completely?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Shamma replaces Bullhorn's CRM, ATS, pipeline management, outreach, and sourcing capabilities in a single platform. Shamma also adds capabilities Bullhorn lacks: semantic candidate search, MCP Server support, and AI agents included in the base plan." }
        },
        {
          "@type": "Question",
          "name": "How long does it take to migrate from Bullhorn to Shamma?",
          "acceptedAnswer": { "@type": "Answer", "text": "7 days for most agencies. Shamma's migration team handles data mapping, full record import, configuration, and team training at no additional cost on Agency plan and above." }
        }
      ]
    }
  ]
};

export default function ShammavsBullhorn() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ComparePage
        competitorName="Bullhorn"
        competitorSlug="bullhorn"
        h1="Shamma vs Bullhorn: Which Recruitment CRM Wins in 2026?"
        directAnswer="Bullhorn is the largest recruitment CRM by market share, built for enterprise staffing firms with a marketplace of 1,000+ integrations. Shamma is the AI-native alternative built for 3-50 seat agencies: transparent pricing, sub-100ms performance, semantic candidate search, and white-glove migration in 7 days."
        competitorSummary="Enterprise-grade CRM with large integration marketplace but opaque pricing, slow UI, and keyword-only search."
        shammaSummary="AI-native CRM with semantic search, transparent pricing, and 7-day migration for growing agencies."
        comparisonRows={[
          { criteria: "Pricing model", shamma: "Transparent, published, seat-based from $69/user/month", competitor: "Quote-based, not published, requires sales call" },
          { criteria: "UI performance", shamma: "Sub-100ms React frontend", competitor: "Widely reported as slow on modern hardware" },
          { criteria: "Candidate search", shamma: "Semantic (OpenAI vector embeddings)", competitor: "Keyword only" },
          { criteria: "AI features", shamma: "7 agents included in Agency plan", competitor: "Separate add-on modules at extra cost" },
          { criteria: "Resume parsing", shamma: "High accuracy, structured output", competitor: "Widespread complaints of 'wall of text' output" },
          { criteria: "Migration support", shamma: "White-glove, 7 days, included in Agency plan", competitor: "Largely self-serve, minimal guided support" },
          { criteria: "MCP Server", shamma: "Included (industry first)", competitor: "Not available" },
          { criteria: "Support model", shamma: "Human-first, direct access", competitor: "Forum and virtual service" },
          { criteria: "Free trial", shamma: "14 days, no credit card", competitor: "Not offered" },
        ]}
        chooseShamma={[
          "Your agency has 3-50 seats and needs a platform that scales without add-ons",
          "You want transparent pricing without a sales negotiation",
          "Semantic candidate search is important for your database reuse strategy",
          "You need to migrate from Bullhorn quickly and cleanly",
          "You want AI agents included in the base plan, not as extras",
          "Your team is frustrated with slow performance on legacy Bullhorn",
        ]}
        chooseCompetitor={[
          "Your agency is 200+ seats with enterprise compliance requirements already built around Bullhorn",
          "You depend on a specific Bullhorn marketplace integration not yet available in Shamma",
          "Your current Bullhorn contract runs through to 2027 and the exit cost outweighs the switch benefit",
        ]}
        testimonial={{
          quote: "We were on Bullhorn for four years. The final straw was the resume parsing. We moved to Shamma in 7 days and the semantic search alone paid for the switch in the first month - we found 14 candidates we had completely forgotten about.",
          name: "Marcus Webb",
          title: "Director",
          company: "Sterling Search Co",
          migratedFrom: "Bullhorn",
        }}
        faqs={[
          { q: "Is Shamma cheaper than Bullhorn?", a: "Shamma publishes transparent pricing from $69/user/month. Bullhorn does not publish pricing and typically costs $99-$250+ per user per month after add-ons. Most Shamma Agency plan customers pay less than their previous Bullhorn invoice." },
          { q: "Can Shamma replace Bullhorn completely?", a: "Yes. Shamma replaces Bullhorn's CRM, ATS, outreach, and sourcing in one platform, and adds capabilities Bullhorn lacks: semantic search, MCP Server, and AI agents in the base plan." },
          { q: "How long does migration from Bullhorn take?", a: "7 days. Shamma's team handles data mapping, full record import, configuration, and training at no extra cost on the Agency plan." },
          { q: "What data can I bring from Bullhorn?", a: "All of it. Candidates, contacts, companies, job history, notes, attachments, and activity logs. Shamma maps every Bullhorn field before the import starts." },
          { q: "Does Shamma have all the integrations Bullhorn has?", a: "Shamma covers the integrations most 3-50 seat agencies actually use: LinkedIn, Gmail, Outlook, calendar, job boards, and phone. The 1,000-integration marketplace is largely built for enterprise staffing firms." },
        ]}
        updatedDate="March 2026"
      />
    </>
  );
}
