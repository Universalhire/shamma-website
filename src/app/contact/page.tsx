import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Demo | Contact Shamma",
  description: "Book a 30-minute Shamma demo. We'll show you the full platform and answer your migration questions live. No sales pressure. Cancel any time.",
  twitter: { card: "summary_large_image", site: "@shammaai" },
};

export default function Contact() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 grid-bg">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-16 md:grid-cols-[1fr_1fr]">
            <div>
              <h1 className="animate-fade-up text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-fg">
                Book a Demo.
              </h1>
              <p className="animate-fade-up delay-2 mt-6 text-[17px] leading-relaxed text-fg-secondary">
                30 minutes. Full platform walkthrough. We&apos;ll answer every migration question live and give you a firm go-live timeline before the call ends.
              </p>

              <div className="mt-10 space-y-3">
                {[
                  "See the full platform, including all 7 AI agents",
                  "Ask migration questions about your current CRM",
                  "Get a firm quote and pricing confirmation",
                  "No sales pressure. Cancel any time.",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-[14px] text-fg-secondary">
                    <Check size={14} className="text-fg-muted flex-shrink-0" /> {item}
                  </div>
                ))}
              </div>

              <div className="mt-12 space-y-4">
                <p className="text-[12px] font-semibold uppercase tracking-widest text-fg-faint">Or contact us directly</p>
                <div>
                  <a href="mailto:hello@shamma.ai" className="text-[15px] font-medium text-fg hover:text-fg-secondary transition-colors">hello@shamma.ai</a>
                  <p className="text-[13px] text-fg-muted mt-0.5">General enquiries and demo requests</p>
                </div>
                <div>
                  <a href="mailto:migrate@shamma.ai" className="text-[15px] font-medium text-fg hover:text-fg-secondary transition-colors">migrate@shamma.ai</a>
                  <p className="text-[13px] text-fg-muted mt-0.5">Migration-specific questions</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-8">
              <p className="text-[15px] font-semibold text-fg mb-6">Book your 30-minute demo</p>
              <form className="space-y-5" action="mailto:sales@shamma.ai" method="POST" encType="text/plain">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="first-name" className="block text-[12px] font-medium text-fg-muted mb-1.5">First name</label>
                    <input
                      id="first-name"
                      name="first_name"
                      type="text"
                      required
                      placeholder="Jane"
                      className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-[14px] text-fg placeholder:text-fg-faint focus:border-fg-faint focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-[12px] font-medium text-fg-muted mb-1.5">Last name</label>
                    <input
                      id="last-name"
                      name="last_name"
                      type="text"
                      required
                      placeholder="Smith"
                      className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-[14px] text-fg placeholder:text-fg-faint focus:border-fg-faint focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-[12px] font-medium text-fg-muted mb-1.5">Work email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@yourcompany.com"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-[14px] text-fg placeholder:text-fg-faint focus:border-fg-faint focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="agency" className="block text-[12px] font-medium text-fg-muted mb-1.5">Agency name</label>
                  <input
                    id="agency"
                    name="agency"
                    type="text"
                    required
                    placeholder="Your Agency"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-[14px] text-fg placeholder:text-fg-faint focus:border-fg-faint focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="team-size" className="block text-[12px] font-medium text-fg-muted mb-1.5">Team size</label>
                  <select
                    id="team-size"
                    name="team_size"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-[14px] text-fg focus:border-fg-faint focus:outline-none transition-colors"
                  >
                    <option value="">Select team size</option>
                    <option value="1-3">1-3 recruiters</option>
                    <option value="4-10">4-10 recruiters</option>
                    <option value="11-25">11-25 recruiters</option>
                    <option value="26-50">26-50 recruiters</option>
                    <option value="50+">50+ recruiters</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="current-crm" className="block text-[12px] font-medium text-fg-muted mb-1.5">Current CRM (if any)</label>
                  <select
                    id="current-crm"
                    name="current_crm"
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-[14px] text-fg focus:border-fg-faint focus:outline-none transition-colors"
                  >
                    <option value="">Select current CRM</option>
                    <option value="bullhorn">Bullhorn</option>
                    <option value="loxo">Loxo</option>
                    <option value="recruiterflow">Recruiterflow</option>
                    <option value="vincere">Vincere</option>
                    <option value="manatal">Manatal</option>
                    <option value="other">Other</option>
                    <option value="none">No CRM yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-[12px] font-medium text-fg-muted mb-1.5">Anything specific you want to cover? (optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Migration questions, specific features, pricing details..."
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-[14px] text-fg placeholder:text-fg-faint focus:border-fg-faint focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-accent-fg transition-opacity hover:opacity-80"
                >
                  Book Demo
                </button>
                <p className="text-[11px] text-fg-faint text-center">We reply within 2 hours during business hours (AEST).</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Switching from Bullhorn?", href: "/migration/switch-from-bullhorn", label: "Bullhorn migration guide" },
              { title: "Switching from Loxo?", href: "/migration/switch-from-loxo", label: "Loxo migration guide" },
              { title: "Compare all options?", href: "/compare/shamma-vs-bullhorn", label: "See all comparisons" },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-border bg-card p-5 hover:bg-card-hover transition-colors">
                <p className="text-[14px] font-semibold text-fg mb-2">{card.title}</p>
                <Link href={card.href} className="text-[13px] text-fg-muted hover:text-fg transition-colors">{card.label} &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
