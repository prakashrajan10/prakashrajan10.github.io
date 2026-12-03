"use client";
import { useEffect, useRef, type ElementType } from "react";

/** Headline whose letters rise in once, then swell heavier as the cursor nears them. */
export default function CursorType({ text, as = "h2", className = "" }: { text: string; as?: ElementType; className?: string }) {
  const T = as;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-l]"));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.in = "1"; io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.dataset.in = "1"; return () => io.disconnect(); }
    const move = (e: PointerEvent) => letters.forEach((l) => {
      const b = l.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
      l.style.fontWeight = String(Math.round(300 + 500 * Math.max(0, 1 - d / 200)));
    });
    const reset = () => letters.forEach((l) => (l.style.fontWeight = ""));
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", reset);
    return () => { io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", reset); };
  }, []);
  let n = 0;
  return (
    <T ref={root} aria-label={text} className={`group font-light ${className}`}>
      {text.split(" ").map((w, wi) => (
        <span key={wi} aria-hidden className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
          {w.split("").map((c, ci) => (
            <span key={ci} data-l style={{ transitionDelay: `${n++ * 24}ms` }}
              className="inline-block translate-y-[110%] transition-transform duration-700 ease-out group-data-[in=1]:translate-y-0">{c}</span>))}
        </span>))}
    </T>
  );
}
