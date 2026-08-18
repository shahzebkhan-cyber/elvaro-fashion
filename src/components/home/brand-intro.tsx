import Image from "next/image";
import Link from "next/link";

const PILLARS = [
  { title: "Premium Fabrics", desc: "Sourced for durability, comfort and a refined hand-feel." },
  { title: "Considered Design", desc: "Timeless silhouettes engineered to outlast passing trends." },
  { title: "Ethical Craft", desc: "Produced in small, responsible batches with skilled artisans." },
];

export default function BrandIntro() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[480px]">
          <Image
            src="https://images.pexels.com/photos/9594684/pexels-photo-9594684.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1000"
            alt="Inside the ELVARO atelier"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">Our Story</p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">
            A modern fashion house built on quiet confidence.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-black/65">
            ELVARO was founded on a simple belief: true luxury lies in restraint. Every
            piece we release is shaped by considered tailoring, premium natural
            fibres and a neutral palette designed to move seamlessly through your
            wardrobe — season after season.
          </p>
          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.title} className="border-t border-black/10 pt-4">
                <p className="text-sm font-semibold">{p.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-black/55">{p.desc}</p>
              </div>
            ))}
          </div>
          <Link
            href="/about"
            className="mt-9 inline-block rounded-full border border-black px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition hover:bg-black hover:text-white"
          >
            Discover ELVARO
          </Link>
        </div>
      </div>
    </section>
  );
}
