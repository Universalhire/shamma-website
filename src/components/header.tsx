"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

const productLinks = [
  { label: "AI and Agents", href: "/product/ai", desc: "Recruiter assistants for search, notes, and follow-up" },
  { label: "CRM, ATS and Pipeline", href: "/product/crm", desc: "Unified candidate, client, job, and deal management" },
  { label: "Sequences", href: "/product/sequences", desc: "Multi-channel outreach automation" },
  { label: "Semantic Search", href: "/product/semantic-search", desc: "Reuse more candidates by fit, not keywords" },
  { label: "MCP Server", href: "/product/mcp-server", desc: "Connect your CRM to Claude and ChatGPT", badge: "Industry First" },
];

const solutionsLinks = [
  { label: "Recruiting Agencies", href: "/solutions/recruiting-agencies", desc: "3-50 seat agency platform" },
  { label: "Executive Search", href: "/solutions/executive-search", desc: "Retained and contingency search" },
  { label: "Staffing Firms", href: "/solutions/staffing", desc: "High-volume and contract staffing" },
];

const resourcesLinks = [
  { label: "Blog", href: "/resources/blog" },
  { label: "Glossary", href: "/resources/glossary" },
  { label: "ROI Calculator", href: "/resources/roi-calculator" },
];

function Dropdown({ label, links }: {
  label: string;
  links: { label: string; href: string; desc?: string; badge?: string }[];
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 80);
  }, [cancelClose]);

  const handleEnter = useCallback(() => {
    cancelClose();
    setOpen(true);
  }, [cancelClose]);

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={scheduleClose}
    >
      <button
        className="flex items-center gap-1 text-[13px] text-fg-muted transition-colors hover:text-fg py-2"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown size={11} className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Invisible bridge fills the gap between button and panel so cursor travel doesn't trigger close */}
      {open && (
        <div
          className="absolute left-0 top-full h-3 w-full"
          onMouseEnter={handleEnter}
          onMouseLeave={scheduleClose}
        />
      )}

      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-3 min-w-[260px] rounded-xl border border-border bg-bg-secondary py-1.5 shadow-2xl shadow-black/50"
          onMouseEnter={handleEnter}
          onMouseLeave={scheduleClose}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-start gap-3 px-4 py-2.5 transition-colors hover:bg-card"
              onClick={() => setOpen(false)}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-medium text-fg">{l.label}</span>
                  {l.badge && (
                    <span className="rounded-full bg-brand-subtle px-2 py-0.5 text-[10px] font-semibold text-brand-light leading-none">
                      {l.badge}
                    </span>
                  )}
                </div>
                {l.desc && <span className="text-[12px] text-fg-muted mt-0.5 block">{l.desc}</span>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const toggleMobile = (section: string) => {
    setExpandedMobile(expandedMobile === section ? null : section);
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "h-12 border-b border-border bg-bg/95 backdrop-blur-xl"
          : "h-16 border-b border-transparent bg-transparent"
      }`}
    >
      <nav className={`mx-auto flex max-w-[1200px] items-center justify-between px-6 transition-all duration-200 ${scrolled ? "h-12" : "h-16"}`}>
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 z-10">
          <Image src="/logo.png" alt="Shamma" width={26} height={26} className="rounded-md" />
          <span className="text-[15px] font-bold tracking-tight text-fg">Shamma</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Dropdown label="Product" links={productLinks} />
          <Dropdown label="Solutions" links={solutionsLinks} />
          <Link href="/customers" className="text-[13px] text-fg-muted transition-colors hover:text-fg">Customers</Link>
          <Link href="/pricing" className="text-[13px] text-fg-muted transition-colors hover:text-fg">Pricing</Link>
          <Dropdown label="Resources" links={resourcesLinks} />
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="https://app.shamma.ai" className="text-[13px] text-fg-muted transition-colors hover:text-fg">Sign In</Link>
          <Link
            href="/contact"
            className="rounded-full border border-border bg-card px-4 py-1.5 text-[13px] font-medium text-fg transition-colors hover:bg-card-hover hover:border-fg-faint"
          >
            Get Demo
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-1 text-fg-muted hover:text-fg"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-bg px-6 py-4 md:hidden overflow-y-auto max-h-[calc(100vh-64px)]">
          <div className="flex flex-col">
            {[
              { key: "product", label: "Product", links: productLinks },
              { key: "solutions", label: "Solutions", links: solutionsLinks },
              { key: "resources", label: "Resources", links: resourcesLinks },
            ].map(({ key, label, links }) => (
              <div key={key}>
                <button
                  onClick={() => toggleMobile(key)}
                  className="flex w-full items-center justify-between py-3 text-[14px] text-fg-muted hover:text-fg"
                >
                  {label}
                  <ChevronDown size={13} className={`transition-transform ${expandedMobile === key ? "rotate-180" : ""}`} />
                </button>
                {expandedMobile === key && (
                  <div className="mb-2 ml-3 flex flex-col gap-0.5">
                    {links.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="py-2 text-[13px] text-fg-faint hover:text-fg flex items-center gap-2"
                      >
                        {l.label}
                        {(l as { badge?: string }).badge && (
                          <span className="rounded-full bg-brand-subtle px-2 py-0.5 text-[10px] font-medium text-brand-light">
                            {(l as { badge?: string }).badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/customers" onClick={() => setOpen(false)} className="py-3 text-[14px] text-fg-muted hover:text-fg border-t border-border">Customers</Link>
            <Link href="/pricing" onClick={() => setOpen(false)} className="py-3 text-[14px] text-fg-muted hover:text-fg border-t border-border">Pricing</Link>
            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
              <Link href="https://app.shamma.ai" onClick={() => setOpen(false)} className="text-[13px] text-fg-muted">Sign In</Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2 text-[13px] font-medium text-fg"
              >
                Get Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
