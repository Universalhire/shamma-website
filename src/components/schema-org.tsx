export function SchemaOrg() {
  const org = { "@context": "https://schema.org", "@type": "Organization", name: "Shamma", url: "https://shamma.ai", description: "AI-powered recruitment CRM for modern agencies.", sameAs: ["https://www.linkedin.com/company/shamma-ai"] };
  const site = { "@context": "https://schema.org", "@type": "WebSite", name: "Shamma", url: "https://shamma.ai" };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(site) }} />
    </>
  );
}
