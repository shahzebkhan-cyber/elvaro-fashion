import Link from "next/link";
import Image from "next/image";

export default function PromoBanner() {
  return (
    <section className="relative mx-4 my-4 overflow-hidden rounded-3xl sm:mx-6 lg:mx-10">
      <div className="relative h-[420px] w-full sm:h-[380px]">
        <Image
          src="https://images.pexels.com/photos/30410057/pexels-photo-30410057.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1800"
          alt="ELVARO seasonal sale"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 px-6 text-center text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d8c08e]">
            Limited Time
          </p>
          <h2 className="font-serif-display max-w-2xl text-balance text-[clamp(1.9rem,5vw,3.2rem)] font-semibold leading-tight">
            Up to 40% Off Selected Styles
          </h2>
          <p className="max-w-md text-sm text-white/75">
            Refresh your wardrobe with considered pieces from the ELVARO archive sale — while stocks last.
          </p>
          <Link
            href="/shop?category=sale"
            className="mt-3 rounded-full bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-white/90"
          >
            Shop The Sale
          </Link>
        </div>
      </div>
    </section>
  );
}
