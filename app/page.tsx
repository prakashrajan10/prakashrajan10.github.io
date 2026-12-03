import Nav from "@/components/Nav";
import RackStage from "@/components/RackStage";
import { stats, skills, tools, jobs, contact } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Nav />
      <RackStage />

      <section id="about" className="mx-auto grid max-w-6xl gap-12 px-6 py-28 md:grid-cols-2 md:px-12">
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight md:text-6xl">Engineer's eye, marketer's brief.</h2>
          <p className="mt-6 max-w-prose text-lg">I hold a BE in Computer Science and an MBA in Marketing, so I can fix a crawl error in the morning and plan the content strategy that follows it in the afternoon. I work from Coimbatore with clients across four countries and teach SEO to the next batch of marketers.</p>
          <dl className="mt-10 grid grid-cols-2 gap-6">
            {stats.map(([n, l]) => (<div key={l}><dt className="font-display text-5xl font-extrabold text-signal">{n}</dt><dd>{l}</dd></div>))}
          </dl>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold">What I do</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{skills.map((s) => <li key={s} className="rounded-full border-2 border-ink px-4 py-1.5">{s}</li>)}</ul>
          <h3 className="mt-10 font-display text-2xl font-semibold">Tools I use daily</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{tools.map((s) => <li key={s} className="rounded-full bg-ink px-4 py-1.5 text-paper">{s}</li>)}</ul>
        </div>
      </section>

      <section id="experience" className="bg-ink px-6 py-28 text-paper md:px-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl font-bold md:text-6xl">Where I've worked</h2>
          <ol className="mt-12 divide-y divide-paper/20">
            {jobs.map(([when, role, org, text]) => (
              <li key={when} className="grid gap-2 py-8 md:grid-cols-[180px_1fr_1.4fr] md:gap-8">
                <span className="text-amber">{when}</span>
                <div><h3 className="font-display text-2xl font-semibold">{role}</h3><p className="text-paper/70">{org}</p></div>
                <p>{text}</p>
              </li>))}
          </ol>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-28 md:px-12">
        <h2 className="font-display text-5xl font-extrabold leading-none md:text-8xl">Want to rank higher?</h2>
        <p className="mt-6 max-w-prose text-lg">Open to freelance projects and full-time roles. Send your site and what you want it to do.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={`mailto:${contact.email}`} className="rounded-full bg-signal px-8 py-4 font-semibold text-paper">Email {contact.email}</a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="rounded-full border-2 border-ink px-8 py-4 font-semibold">Call {contact.phone}</a>
          <a href={contact.site} className="rounded-full border-2 border-ink px-8 py-4 font-semibold">courseandcontent.com</a>
        </div>
        <p className="mt-20 text-sm text-ink/60">© 2026 Prakash Rajan · Coimbatore, India</p>
      </section>
    </main>
  );
}
