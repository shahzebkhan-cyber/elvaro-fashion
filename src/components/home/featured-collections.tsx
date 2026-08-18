import Link from "next/link";
import Image from "next/image";

const COLLECTIONS = [
  {
    label: "Menswear",
    href: "/shop?category=men",
    image:
      "https://images.pexels.com/photos/2364577/pexels-photo-2364577.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
  },
  {
    label: "Womenswear",
    href: "/shop?category=women",
    image:
      "https://images.pexels.com/photos/30733898/pexels-photo-30733898.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
  },
  {
    label: "Accessories",
    href: "/shop?category=accessories",
    image:
      "https://images.pexels.com/photos/3766112/pexels-photo-3766112.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
  },
];

export default function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">Shop by</p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">Featured Collections</h2>
        </div>
        <Link href="/shop" className="link-underline hidden text-sm font-medium sm:block">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {COLLECTIONS.map((c, i) => (
          <Link
            key={c.label}
            href={c.href}
            className={`group relative block h-[420px] overflow-hidden rounded-2xl bg-black/5 animate-fade-in-up ${
              i === 1 ? "delay-1" : i === 2 ? "delay-2" : ""
            }`}
          >
            <Image
              src={c.image}
              alt={c.label}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-serif-display text-2xl font-semibold text-white">{c.label}</p>
              <span className="mt-2 inline-block border-b border-white/60 pb-0.5 text-xs font-medium uppercase tracking-[0.12em] text-white/90 transition group-hover:border-white">
                Discover Now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
