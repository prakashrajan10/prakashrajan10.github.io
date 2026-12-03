const links = [["Work", "#work"], ["About", "#about"], ["Experience", "#experience"], ["Contact", "#contact"]];
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-paper/90 px-4 py-3 text-ink backdrop-blur md:px-12 md:py-4">
      <a href="#" className="font-display text-base font-bold md:text-lg">Prakash Rajan</a>
      <nav className="flex gap-3 text-xs md:gap-5 md:text-sm">{links.map(([l, h]) => <a key={h} href={h} className="hover:underline">{l}</a>)}</nav>
    </header>
  );
}
