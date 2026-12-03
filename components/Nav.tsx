const links = [["Work", "#work"], ["About", "#about"], ["Experience", "#experience"], ["Contact", "#contact"]];
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 text-ink mix-blend-difference md:px-12">
      <a href="#" className="font-display text-lg font-bold text-white">Prakash Rajan</a>
      <nav className="flex gap-5 text-sm text-white">{links.map(([l, h]) => <a key={h} href={h} className="hover:underline">{l}</a>)}</nav>
    </header>
  );
}
