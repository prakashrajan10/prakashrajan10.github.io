"use client";
import { useEffect, useRef } from "react";
/** The amber line fills as you scroll; each job lights up when the line reaches it. */
export default function Timeline({ jobs }: { jobs: string[][] }) {
  const ol = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ol.current!, rows = Array.from(el.children) as HTMLElement[];
    const tick = () => {
      const r = el.getBoundingClientRect(), y = innerHeight * 0.6;
      el.style.setProperty("--fill", `${Math.min(1, Math.max(0, (y - r.top) / r.height)) * 100}%`);
      rows.forEach((li) => (li.dataset.on = li.getBoundingClientRect().top < y ? "1" : "0"));
    };
    tick(); addEventListener("scroll", tick, { passive: true }); addEventListener("resize", tick);
    return () => { removeEventListener("scroll", tick); removeEventListener("resize", tick); };
  }, []);
  return (
    <ol ref={ol} className="relative mt-14 border-l-2 border-paper/20 pl-8 md:pl-12">
      <span aria-hidden className="absolute -left-[2px] top-0 w-[2px] bg-amber" style={{ height: "var(--fill, 0%)" }} />
      {jobs.map(([when, role, org, text]) => (
        <li key={when} data-on="0" className="relative grid gap-2 py-8 opacity-30 transition-opacity duration-500 data-[on=1]:opacity-100 md:grid-cols-[170px_1fr_1.4fr] md:gap-8">
          <i aria-hidden className="absolute -left-[41px] top-10 h-4 w-4 rounded-full border-2 border-amber bg-ink md:-left-[57px]" />
          <span className="text-amber">{when}</span>
          <div><h3 className="font-display text-2xl font-semibold">{role}</h3><p className="text-paper/70">{org}</p></div>
          <p>{text}</p>
        </li>))}
    </ol>
  );
}
