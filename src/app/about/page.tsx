import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About ELVARO | Modern Premium Fashion",
  description:
    "Discover the story of ELVARO — a modern premium fashion brand built on considered design, premium fabrics and ethical craftsmanship.",
};

const VALUES = [
  {
    title: "Quality First",
    desc: "Every fabric is tested for durability, comfort and finish before it ever reaches our ateliers.",
  },
  {
    title: "Timeless Design",
    desc: "We design collections meant to be worn for years, not seasons — free from fleeting trends.",
  },
  {
    title: "Responsible Craft",
    desc: "Produced in small batches with skilled artisans, minimising waste at every stage.",
  },
  {
    title: "Customer Obsessed",
    desc: "From sizing guidance to easy exchanges, we design the experience around you.",
  },
];

const MILESTONES = [
  { year: "2019", text: "ELVARO founded in Lahore with a single capsule collection of essential tees." },
  { year: "2021", text: "Expanded into denim and outerwear, opening our first flagship studio." },
  { year: "2023", text: "Reached 50,000+ customers across Pakistan with nationwide delivery." },
  { year: "2025", text: "Launched ELVARO Womenswear and our first accessories line." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative flex h-[60vh] min-h-[420px] items-end overflow-hidden bg-black text-white">
        <Image
          src="https://images.pexels.com/photos/8581033/pexels-photo-8581033.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800"
          alt="Inside the ELVARO studio"
          fill
          className="object-cover opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pb-16 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">About Us</p>
          <h1 className="font-serif-display mt-4 max-w-2xl text-balance text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-tight">
            Modern fashion, made with intention.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1000px] px-4 py-20 text-center sm:px-6">
        <p className="text-[15px] leading-relaxed text-black/65 sm:text-lg">
          ELVARO is a premium clothing brand built for individuals who value quiet
          confidence over loud statements. We believe great style begins with
          exceptional fabric, precise tailoring and a disciplined, neutral colour
          palette — black, white, off-white, and understated gold. Every ELVARO
          piece is designed to move effortlessly between your everyday life and
          your most considered moments.
        </p>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-black/10 bg-white p-7">
              <p className="font-serif-display text-xl font-semibold">{v.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-black/60">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-black py-20 text-white">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">Our Journey</p>
          <h2 className="font-serif-display mt-2 text-center text-3xl font-semibold sm:text-4xl">Milestones</h2>
          <div className="mt-12 space-y-8">
            {MILESTONES.map((m) => (
              <div key={m.year} className="flex gap-6 border-b border-white/10 pb-8">
                <p className="font-serif-display w-20 flex-shrink-0 text-2xl font-semibold text-[#d8c08e]">{m.year}</p>
                <p className="text-sm leading-relaxed text-white/70">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-20 text-center sm:px-6 lg:px-10">
        <h2 className="font-serif-display text-3xl font-semibold sm:text-4xl">Experience ELVARO for yourself</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-black/60">
          Explore our latest collection of considered essentials, crafted for the modern wardrobe.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block rounded-full bg-black px-9 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85"
        >
          Shop The Collection
        </Link>
      </section>
    </div>
  );
}
