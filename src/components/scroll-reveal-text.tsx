"use client";
import { useEffect, useRef } from "react";

export function ScrollRevealText({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLSpanElement>("[data-word]");
    function onScroll() {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const h = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (h * 0.85 - rect.top) / (h * 0.6)));
      const count = Math.floor(progress * words.length);
      words.forEach((w, i) => {
        if (i < count) { w.style.color = "var(--fg)"; w.style.opacity = "1"; }
        else if (i === count) { const p = (progress * words.length) - count; w.style.opacity = String(0.35 + p * 0.65); w.style.color = p > 0.5 ? "var(--fg)" : ""; }
        else { w.style.color = ""; w.style.opacity = ""; }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <p ref={ref} className={className}>
      {children.split(" ").map((word, i, arr) => (
        <span key={i} data-word className="transition-colors duration-100" style={{ color: "var(--fg-faint)", opacity: 0.35 }}>{word}{i < arr.length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
}
