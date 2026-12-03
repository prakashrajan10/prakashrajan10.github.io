export default function Marquee({ items, reverse = false, className = "" }: { items: string[]; reverse?: boolean; className?: string }) {
  return (
    <div className={`marquee-wrap overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <div className={`marquee flex w-max ${reverse ? "rev" : ""}`}>
        {[0, 1].map((k) => (
          <span key={k} className="flex shrink-0">
            {items.map((i) => (<span key={i} className="px-6">{i}<span className="ml-12 text-amber">✳</span></span>))}
          </span>))}
      </div>
    </div>
  );
}
