import CursorType from "@/components/CursorType";
import Magnetic from "@/components/Magnetic";
import Marquee from "@/components/Marquee";

export default function Hero() {
  return (
    <section className="flex min-h-[100svh] flex-col bg-signal text-paper">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-12 pt-28 md:px-12">
        <p className="text-base md:text-lg">Prakash Rajan · SEO and digital marketing · Coimbatore</p>
        <CursorType as="h1" text="I help businesses get found on Google." className="mt-5 font-display text-5xl leading-[1.02] md:text-8xl" />
        <p className="mt-8 max-w-xl text-lg">BE in Computer Science plus an MBA in Marketing. Clients in the USA, Australia, UAE and India.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Magnetic><a href="#work" className="block rounded-full bg-ink px-7 py-3.5 font-semibold text-paper">See my work</a></Magnetic>
          <Magnetic><a href="#contact" className="block rounded-full border-2 border-paper px-7 py-3.5 font-semibold">Get in touch</a></Magnetic>
        </div>
      </div>
      <Marquee items={["USA", "Australia", "UAE", "India", "Coimbatore"]} className="bg-ink py-4 font-display text-2xl font-semibold text-paper md:text-4xl" />
    </section>
  );
}
