"use client";
import { useEffect, useRef, useState } from "react";
import { groups } from "@/lib/data";

/** Scroll-driven 3D rack. The section is tall; the stage inside is sticky.
 *  Scroll progress p (0..1) rotates the rack and slides one unit out at a time. */
export default function RackStage() {
  const sec = useRef<HTMLElement>(null);
  const rack = useRef<HTMLDivElement>(null);
  const units = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0, last = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const s = sec.current; if (!s) return;
      const r = s.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      if (p === last) return; last = p;
      rack.current!.style.transform = `rotateX(10deg) rotateY(${-30 + p * 60}deg)`;
      const t = p * groups.length;
      units.current.forEach((u, i) => {
        if (!u) return;
        const d = Math.max(0, 1 - Math.abs(t - i - 0.5) * 1.3);
        u.style.transform = `translateZ(${d * 130}px) translateX(${d * 30}px)`;
        u.style.opacity = String(0.5 + d * 0.5);
      });
      setActive(Math.min(groups.length - 1, Math.floor(t)));
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  const g = groups[active];
  return (
    <section ref={sec} id="work" className="relative h-[480vh] bg-signal" aria-label="Client work">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden text-paper md:block">
        <div className="relative z-10 px-6 pt-20 md:absolute md:left-12 md:top-1/2 md:max-w-md md:-translate-y-1/2 md:p-0">
          <p className="text-sm text-paper/80">Client work · {active + 1} of {groups.length}</p>
          <h2 className="mt-1 font-display text-3xl font-bold leading-tight md:mt-2 md:text-6xl md:leading-none">{g.title}</h2>
          <p className="mt-2 text-sm text-paper/90 md:mt-3 md:text-base">{g.note}</p>
          <ul className="mt-3 space-y-1 text-sm md:mt-5 md:space-y-1.5 md:text-base">
            {g.clients.map(([n, l]) => (
              <li key={n} className="flex justify-between gap-3 border-b border-paper/30 pb-1">
                <span className="font-medium">{n}</span><span className="text-right text-xs text-paper/80 md:text-sm">{l}</span>
              </li>))}
          </ul>
        </div>

        <div className="stage-3d relative flex flex-1 items-center justify-center md:absolute md:inset-0 md:justify-end md:pr-[10vw]">
          <div ref={rack} className="rack-3d w-[68vw] max-w-[520px] origin-center scale-[0.8] md:w-[520px] md:scale-100">
            {groups.map((x, i) => (
              <div key={x.title} ref={(el) => { units.current[i] = el; }}
                className="unit-3d mb-2 flex h-12 items-center justify-between rounded-md border-2 border-ink bg-paper px-4 text-ink shadow-[6px_6px_0_#0F1720] md:mb-3 md:h-[11vh] md:min-h-[64px] md:px-5 md:shadow-[8px_8px_0_#0F1720]">
                <span className="font-display text-base font-semibold md:text-xl">{x.title}</span>
                <span className="flex items-center gap-1.5" aria-hidden>
                  {x.clients.slice(0, 5).map((_, k) => (
                    <i key={k} className={`h-2 w-2 rounded-full md:h-2.5 md:w-2.5 ${k === 0 ? "bg-amber" : "bg-ink/25"}`} />))}
                </span>
              </div>))}
          </div>
        </div>
      </div>
    </section>
  );
}
