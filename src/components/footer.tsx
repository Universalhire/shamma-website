import Link from "next/link";
import Image from "next/image";

const columns = {
  Product: [
    { label: "AI and Agents", href: "/product/ai" },
    { label: "CRM and Pipeline", href: "/product/crm" },
    { label: "Sequences", href: "/product/sequences" },
    { label: "Semantic Search", href: "/product/semantic-search" },
    { label: "MCP Server", href: "/product/mcp-server" },
    { label: "Pricing", href: "/pricing" },
  ],
  Solutions: [
    { label: "Recruiting Agencies", href: "/solutions/recruiting-agencies" },
    { label: "Executive Search", href: "/solutions/executive-search" },
    { label: "Staffing Firms", href: "/solutions/staffing" },
  ],
  Compare: [
    { label: "vs Bullhorn", href: "/compare/shamma-vs-bullhorn" },
    { label: "vs Recruiterflow", href: "/compare/shamma-vs-recruiterflow" },
    { label: "vs Loxo", href: "/compare/shamma-vs-loxo" },
    { label: "vs Manatal", href: "/compare/shamma-vs-manatal" },
    { label: "vs Vincere", href: "/compare/shamma-vs-vincere" },
  ],
  Resources: [
    { label: "Blog", href: "/resources/blog" },
    { label: "Glossary", href: "/resources/glossary" },
    { label: "ROI Calculator", href: "/resources/roi-calculator" },
    { label: "Switch from Bullhorn", href: "/migration/switch-from-bullhorn" },
    { label: "Switch from Loxo", href: "/migration/switch-from-loxo" },
    { label: "Customers", href: "/customers" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-1">
              <Image src="/logo.png" alt="Shamma" width={22} height={22} className="rounded-md" />
              <span className="text-[15px] font-bold tracking-tight text-fg">Shamma</span>
            </Link>
            <p className="mt-3 text-[12px] leading-relaxed text-fg-muted max-w-[160px]">
              The AI recruitment CRM for 3-50 seat agencies.
            </p>
            <div className="mt-4 flex gap-4">
              <a href="https://twitter.com/shammaai" aria-label="Shamma on X" className="text-[12px] text-fg-muted hover:text-fg transition-colors">X (Twitter)</a>
              <a href="https://linkedin.com/company/shammaai" aria-label="Shamma on LinkedIn" className="text-[12px] text-fg-muted hover:text-fg transition-colors">LinkedIn</a>
            </div>
          </div>
          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-fg-faint mb-4">{title}</p>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[13px] text-fg-muted transition-colors hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-[12px] text-fg-faint md:flex-row md:items-center">
          <span>&copy; {new Date().getFullYear()} Shamma. All rights reserved.</span>
          <span>Built in Australia</span>
        </div>
      </div>
    </footer>
  );
}
