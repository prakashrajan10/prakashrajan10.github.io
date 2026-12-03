import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import RackStage from "@/components/RackStage";
import CursorType from "@/components/CursorType";
import CountUp from "@/components/CountUp";
import Marquee from "@/components/Marquee";
import Magnetic from "@/components/Magnetic";
import Timeline from "@/components/Timeline";
import { stats, skills, tools, jobs, contact } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <RackStage />

      <section id="about" className="mx-auto max-w-6xl px-6 py-28 md:px-12">
        <CursorType as="h2" text="Engineer's eye, marketer's brief." className="font-display text-5xl leading-[1.02] md:text-8xl" />
        <div className="mt-14 grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <p className="max-w-prose text-lg">I hold a BE in Computer Science and an MBA in Marketing, so I can fix a crawl error in the morning and plan the content strategy that follows it in the afternoon. I work from Coimbatore with clients across four countries and teach SEO to the next batch of marketers.</p>
          <dl className="grid grid-cols-2 gap-8">
            {stats.map(([n, l]) => (<div key={l}><dt className="font-display text-6xl font-extrabold text-signal"><CountUp value={n} /></dt><dd>{l}</dd></div>))}
          </dl>
        </div>
      </section>

      <section className="border-y-2 border-ink bg-mint py-6 font-display text-3xl font-semibold md:text-5xl" aria-label="Skills and tools">
        <Marquee items={skills} />
        <Marquee items={tools} reverse className="mt-4 text-signal" />
      </section>

      <section id="experience" className="bg-ink px-6 py-28 text-paper md:px-12">
        <div className="mx-auto max-w-6xl">
          <CursorType as="h2" text="Where I've worked" className="font-display text-5xl md:text-8xl" />
          <Timeline jobs={jobs} />
        </div>
      </section>

      <section id="contact" className="overflow-hidden pt-28">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <CursorType as="h2" text="Want to rank higher?" className="font-display text-6xl leading-[0.95] md:text-9xl" />
          <p className="mt-8 max-w-prose text-lg">Open to freelance projects and full-time roles. Send your site and what you want it to do.</p>
          <div className="mt-10 flex flex-wrap gap-5">
            <Magnetic><a href={`mailto:${contact.email}`} className="block rounded-full bg-signal px-8 py-4 font-semibold text-paper">Email {contact.email}</a></Magnetic>
            <Magnetic><a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="block rounded-full border-2 border-ink px-8 py-4 font-semibold">Call {contact.phone}</a></Magnetic>
            <Magnetic><a href={contact.site} className="block rounded-full border-2 border-ink px-8 py-4 font-semibold">courseandcontent.com</a></Magnetic>
          </div>
        </div>
        <Marquee items={["Start a project", "Open to freelance", "Open to full-time", "Say hello"]} className="mt-24 bg-ink py-5 font-display text-3xl font-semibold text-paper md:text-5xl" />
        <p className="px-6 py-6 text-sm text-ink/60 md:px-12">© 2026 Prakash Rajan · Coimbatore, India</p>
      </section>
    </main>
  );
}
