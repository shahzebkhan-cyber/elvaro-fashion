"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatPKR } from "@/lib/products";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useUI } from "@/context/ui-context";
import StarRating from "@/components/star-rating";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { openQuickView, openCart } = useUI();
  const router = useRouter();
  const [justAdded, setJustAdded] = useState(false);
  const wished = has(product.id);
  const price = product.salePrice ?? product.price;
  const discountPct = product.salePrice
    ? Math.round(100 - (product.salePrice / product.price) * 100)
    : 0;

  function quickAdd() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price,
        size: product.sizes[0],
        color: product.colors[0].name,
      },
      1
    );
    setJustAdded(true);
    openCart();
    setTimeout(() => setJustAdded(false), 1200);
  }

  function buyNow() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price,
        size: product.sizes[0],
        color: product.colors[0].name,
      },
      1
    );
    router.push("/checkout");
  }

  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-black/5">
        <Link href={`/product/${product.slug}`} className="absolute inset-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
              className="absolute inset-0 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-black px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
              New
            </span>
          )}
          {product.salePrice && (
            <span className="rounded-full bg-[#b8975a] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
              -{discountPct}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow transition hover:scale-110"
        >
          <svg width="15" height="15" viewBox="0 0 20 18" fill={wished ? "#111111" : "none"}>
            <path
              d="M10 17S1.5 12 1.5 6.2A4.2 4.2 0 0110 4a4.2 4.2 0 018.5 2.2C18.5 12 10 17 10 17z"
              stroke="#111111"
              strokeWidth="1.3"
            />
          </svg>
        </button>

        <div className="absolute inset-x-2 bottom-2 z-10 flex translate-y-2 gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 py-2 text-[11px] font-semibold uppercase tracking-wide text-black shadow transition hover:bg-white"
          >
            Quick View
          </button>
          <button
            type="button"
            onClick={quickAdd}
            aria-label="Add to cart"
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-black text-white shadow transition hover:bg-black/85"
          >
            {justAdded ? (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M2 8.5l4 4 8-9" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 19 19" fill="none">
                <path d="M4 6h11l-1 9.5a1.5 1.5 0 01-1.5 1.35H6.5A1.5 1.5 0 015 15.5L4 6z" stroke="white" strokeWidth="1.3" />
                <path d="M6.5 6V4.8a3 3 0 016 0V6" stroke="white" strokeWidth="1.3" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-1">
        <p className="text-[11px] uppercase tracking-[0.08em] text-black/40">
          {product.gender} · {product.type.replace("-", " ")}
        </p>
        <Link href={`/product/${product.slug}`} className="text-[15px] font-medium leading-snug hover:underline">
          {product.name}
        </Link>
        <StarRating rating={product.rating} count={product.reviewCount} />
        <div className="mt-0.5 flex items-center gap-2">
          <span className="text-[15px] font-semibold">{formatPKR(price)}</span>
          {product.salePrice && <span className="text-xs text-black/40 line-through">{formatPKR(product.price)}</span>}
        </div>
        <div className="mt-2 flex gap-2">
          <button
            onClick={quickAdd}
            className="flex-1 rounded-full border border-black/20 py-2 text-[11px] font-semibold uppercase tracking-wide transition hover:border-black"
          >
            Add to Cart
          </button>
          <button
            onClick={buyNow}
            className="flex-1 rounded-full bg-black py-2 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:bg-black/85"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
