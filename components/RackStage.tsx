"use client";
import { useEffect, useRef, useState } from "react";
import { groups } from "@/lib/data";

/** Scroll-driven 3D rack. Section is 500vh tall; the stage inside is sticky.
 *  p (0..1) drives: the RANK cutout zooming open, rack rotation, and which unit slides out. */
export default function RackStage() {
  const sec = useRef<HTMLElement>(null);
  const cut = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const rack = useRef<HTMLDivElement>(null);
  const units = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const s = sec.current; if (!s) return;
      const r = s.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      if (p === last) return; last = p;
      const q = reduce ? 1 : Math.min(1, p / 0.2);
      cut.current!.style.transform = `scale(${1 + q * q * 22})`;
      cut.current!.style.opacity = String(1 - Math.max(0, (q - 0.55) / 0.45));
      intro.current!.style.opacity = String(1 - Math.min(1, q * 2.2));
      rack.current!.style.transform = `rotateX(10deg) rotateY(${-32 + p * 64}deg)`;
      const t = Math.max(0, (p - 0.2) / 0.8) * groups.length;
      units.current.forEach((u, i) => {
        if (!u) return;
        const d = Math.max(0, 1 - Math.abs(t - i - 0.5) * 1.3);
        u.style.transform = `translateZ(${d * 150}px) translateX(${d * 36}px)`;
        u.style.opacity = String(0.45 + d * 0.55);
      });
      setActive(Math.min(groups.length - 1, Math.floor(t)));
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  const g = groups[active];
  return (
    <section ref={sec} id="work" className="relative h-[520vh]" aria-label="Client work">
      <div className="sticky top-0 h-screen overflow-hidden bg-signal text-paper">
        {/* caption for the active rack unit */}
        <div className="absolute inset-x-6 bottom-8 z-10 max-w-md md:inset-x-auto md:left-12 md:top-1/2 md:-translate-y-1/2">
          <p className="text-sm text-paper/70">Client work · {active + 1} of {groups.length}</p>
          <h2 className="mt-2 font-display text-4xl font-bold leading-none md:text-6xl">{g.title}</h2>
          <p className="mt-3 text-paper/80">{g.note}</p>
          <ul className="mt-5 space-y-1.5 text-sm md:text-base">
            {g.clients.map(([n, l]) => (
              <li key={n} className="flex justify-between gap-4 border-b border-paper/25 pb-1.5">
                <span className="font-medium">{n}</span><span className="text-paper/70">{l}</span>
              </li>))}
          </ul>
        </div>

        {/* the rack */}
        <div className="stage-3d absolute inset-0 flex items-center justify-center md:justify-end md:pr-[10vw]">
          <div ref={rack} className="rack-3d relative w-[78vw] max-w-[520px] md:w-[520px]">
            {groups.map((x, i) => (
              <div key={x.title} ref={(el) => { units.current[i] = el; }}
                className="unit-3d mb-3 flex h-[11vh] min-h-[64px] items-center justify-between rounded-md border-2 border-ink bg-paper px-5 text-ink shadow-[8px_8px_0_#0F1720]">
                <span className="font-display text-lg font-semibold md:text-xl">{x.title}</span>
                <span className="flex items-center gap-2" aria-hidden>
                  {x.clients.slice(0, 5).map((_, k) => (
                    <i key={k} className={`h-2.5 w-2.5 rounded-full ${k === 0 ? "bg-amber" : "bg-ink/25"}`} />))}
                </span>
              </div>))}
          </div>
        </div>

        {/* cutout: paper layer, black letters + screen blend = letters show the rack through them */}
        <div ref={cut} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-paper mix-blend-screen" aria-hidden>
          <span className="font-display text-[34vw] font-extrabold leading-none tracking-tighter text-black">RANK</span>
        </div>

        <div ref={intro} className="absolute inset-x-6 bottom-8 z-30 flex flex-wrap items-end justify-between gap-4 text-ink md:inset-x-12">
          <div>
            <h1 className="font-display text-3xl font-bold md:text-5xl">Prakash Rajan</h1>
            <p className="mt-1 max-w-sm text-base md:text-lg">SEO and digital marketing for businesses in the USA, Australia, UAE and India.</p>
          </div>
          <p className="text-sm">Scroll to open the rack ↓</p>
        </div>
      </div>
    </section>
  );
}
