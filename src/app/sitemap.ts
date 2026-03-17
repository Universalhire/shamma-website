import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://shamma.ai";
  const now = new Date().toISOString();

  const routes = [
    { url: "/", priority: 1.0 },
    { url: "/pricing", priority: 0.9 },
    { url: "/customers", priority: 0.9 },
    { url: "/contact", priority: 0.8 },
    { url: "/about", priority: 0.7 },
    { url: "/product/ai", priority: 0.9 },
    { url: "/product/crm", priority: 0.9 },
    { url: "/product/sequences", priority: 0.8 },
    { url: "/product/semantic-search", priority: 0.8 },
    { url: "/product/mcp-server", priority: 0.8 },
    { url: "/solutions/recruiting-agencies", priority: 0.8 },
    { url: "/solutions/executive-search", priority: 0.8 },
    { url: "/solutions/staffing", priority: 0.8 },
    { url: "/migration/switch-from-bullhorn", priority: 1.0 },
    { url: "/migration/switch-from-loxo", priority: 0.8 },
    { url: "/migration/switch-from-vincere", priority: 0.7 },
    { url: "/compare/shamma-vs-bullhorn", priority: 0.9 },
    { url: "/compare/shamma-vs-recruiterflow", priority: 0.8 },
    { url: "/compare/shamma-vs-loxo", priority: 0.8 },
    { url: "/compare/shamma-vs-manatal", priority: 0.7 },
    { url: "/compare/shamma-vs-vincere", priority: 0.7 },
    { url: "/resources/roi-calculator", priority: 0.8 },
    { url: "/resources/glossary", priority: 0.7 },
    { url: "/resources/blog", priority: 0.7 },
  ];

  return routes.map(({ url, priority }) => ({
    url: `${base}${url}`,
    lastModified: now,
    changeFrequency: url.includes("/compare/") || url.includes("/migration/") ? "monthly" : "weekly",
    priority,
  }));
}
