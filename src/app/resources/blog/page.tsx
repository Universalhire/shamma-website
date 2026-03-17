import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Recruitment Blog: AI, CRM, and Agency Growth | Shamma",
  description: "Practical guides for recruitment agencies: AI strategy, CRM selection, outreach automation, and switching from Bullhorn. Updated regularly.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

const posts = [
  {
    title: "The Complete Bullhorn Alternatives Guide for 2026",
    slug: "bullhorn-alternatives-2026",
    category: "Comparison",
    date: "March 2026",
    readTime: "12 min",
    desc: "A direct comparison of the top Bullhorn alternatives for recruiting agencies: Shamma, Loxo, Recruiterflow, Manatal, and Vincere. Includes pricing, AI capabilities, and migration complexity.",
  },
  {
    title: "What is Semantic Candidate Search? (And Why It Beats Keyword Filtering)",
    slug: "semantic-candidate-search",
    category: "AI Strategy",
    date: "March 2026",
    readTime: "8 min",
    desc: "Keyword search misses the candidates your clients are looking for. This guide explains how vector embeddings work, why they matter for recruiters, and what the difference looks like in practice.",
  },
  {
    title: "How to Automate Recruitment Outreach in 2026",
    slug: "automate-recruitment-outreach",
    category: "Automation",
    date: "March 2026",
    readTime: "15 min",
    desc: "A step-by-step playbook for setting up multi-channel outreach sequences that generate 60%+ higher response rates. Includes sequence architecture, personalisation strategy, and channel sequencing logic.",
  },
  {
    title: "MCP Servers for Recruiters: The Complete Guide",
    slug: "mcp-servers-for-recruiters",
    category: "AI Strategy",
    date: "March 2026",
    readTime: "10 min",
    desc: "What is MCP, why does it matter for recruitment agencies, and how do you use it to connect your CRM data to Claude, ChatGPT, and external AI agents? This is the first comprehensive guide for recruiters.",
  },
  {
    title: "Does AI Replace Recruiters? An Honest Answer",
    slug: "does-ai-replace-recruiters",
    category: "Thought Leadership",
    date: "February 2026",
    readTime: "7 min",
    desc: "The honest answer is no, but the question reveals a real tension. This article addresses what AI actually takes over, what it doesn't, and what the 2026 recruiter's job actually looks like.",
  },
  {
    title: "Recruitment CRM vs ATS: What's the Difference and Do You Need Both?",
    slug: "crm-vs-ats",
    category: "Fundamentals",
    date: "February 2026",
    readTime: "6 min",
    desc: "CRM and ATS are often conflated. This guide explains what each does, when you need both, and why the best platforms for agencies combine them in a single unified system.",
  },
];

export default function Blog() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="animate-fade-up inline-block rounded-full border border-border bg-card px-3 py-1 text-[12px] text-fg-muted mb-6">Blog</span>
          <h1 className="animate-fade-up delay-1 max-w-[680px] text-[clamp(2.5rem,6vw,4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg">
            Recruitment Technology, AI Strategy, and Agency Growth.
          </h1>
          <p className="animate-fade-up delay-2 mt-5 max-w-[480px] text-[16px] leading-relaxed text-fg-secondary">
            Practical guides for recruitment agencies. No filler, no buzzwords. Just the information you need to run a better agency.
          </p>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div key={post.slug} className="rounded-xl border border-border bg-card p-6 hover:bg-card-hover transition-colors flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">{post.category}</span>
                  <span className="text-[11px] text-fg-faint">{post.readTime} read</span>
                </div>
                <h2 className="text-[15px] font-semibold text-fg leading-snug mb-3 flex-1">{post.title}</h2>
                <p className="text-[13px] leading-relaxed text-fg-muted mb-5">{post.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-fg-faint">{post.date}</span>
                  <Link href={`/resources/blog/${post.slug}`} className="inline-flex items-center gap-1 text-[12px] font-medium text-fg-muted hover:text-fg transition-colors">
                    Read <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
