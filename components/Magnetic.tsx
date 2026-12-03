"use client";
import { useRef, type ReactNode } from "react";
export default function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current!, b = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px, ${(e.clientY - b.top - b.height / 2) * 0.35}px)`;
  };
  return (
    <span ref={ref} onPointerMove={move} onPointerLeave={() => (ref.current!.style.transform = "")}
      className="inline-block transition-transform duration-200 ease-out">{children}</span>
  );
}
