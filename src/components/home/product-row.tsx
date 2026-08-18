import Link from "next/link";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/product-card";

export default function ProductRow({
  title,
  subtitle,
  products,
  viewAllHref,
}: {
  title: string;
  subtitle: string;
  products: Product[];
  viewAllHref: string;
}) {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">{subtitle}</p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
        </div>
        <Link href={viewAllHref} className="link-underline hidden text-sm font-medium sm:block">
          View All
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <div className="mt-10 flex justify-center sm:hidden">
        <Link
          href={viewAllHref}
          className="rounded-full border border-black/20 px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em]"
        >
          View All
        </Link>
      </div>
    </section>
  );
}
