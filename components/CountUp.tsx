"use client";
import { useEffect, useRef, useState } from "react";
export default function CountUp({ value }: { value: string }) {
  const end = parseInt(value, 10), suffix = value.replace(/\d+/g, "");
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      if (reduce) return setN(end);
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1400); setN(Math.round(end * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(ref.current!); return () => io.disconnect();
  }, [end]);
  return <b ref={ref} className="tabular-nums">{n}{suffix}</b>;
}
