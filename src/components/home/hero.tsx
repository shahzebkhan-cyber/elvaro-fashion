import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-black text-white sm:min-h-[88vh]">
      <img
        src="https://images.pexels.com/photos/20227845/pexels-photo-20227845.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1600&w=1400"
        alt="ELVARO premium fashion campaign"
                      className="object-cover object-top opacity-80"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-16 pt-40 sm:px-6 sm:pb-24 lg:px-10">
        <p className="animate-fade-in-up text-[11px] font-semibold uppercase tracking-[0.35em] text-white/70">
          The Autumn / Winter Edit
        </p>
        <h1 className="font-serif-display animate-fade-in-up delay-1 mt-5 max-w-3xl text-balance text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[1.02]">
          Elevated essentials, quietly refined.
        </h1>
        <p className="animate-fade-in-up delay-2 mt-6 max-w-md text-balance text-base leading-relaxed text-white/75">
          ELVARO crafts modern silhouettes from premium fabrications — designed
          in a considered neutral palette for a wardrobe that lasts.
        </p>
        <div className="animate-fade-in-up delay-3 mt-9 flex flex-wrap items-center gap-4">
          <Link
            href="/shop"
            className="rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-white/90"
          >
            Shop Now
          </Link>
          <Link
            href="/shop?category=new-arrivals"
            className="rounded-full border border-white/50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white/10"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}

