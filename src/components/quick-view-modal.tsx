"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useUI } from "@/context/ui-context";
import { useCart } from "@/context/cart-context";
import { formatPKR } from "@/lib/products";
import StarRating from "@/components/star-rating";

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, openCart } = useUI();
  const { addItem } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  if (!quickViewProduct) return null;
  const p = quickViewProduct;
  const price = p.salePrice ?? p.price;

  function handleAdd() {
    if (!size) return setError("Please select a size.");
    if (!color) return setError("Please select a color.");
    setError("");
    addItem(
      {
        productId: p.id,
        slug: p.slug,
        name: p.name,
        image: p.images[0],
        price,
        size,
        color,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      closeQuickView();
      openCart();
      setSize(null);
      setColor(null);
      setQty(1);
    }, 700);
  }

  function close() {
    closeQuickView();
    setSize(null);
    setColor(null);
    setQty(1);
    setError("");
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button aria-label="Close" onClick={close} className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" />
      <div className="animate-fade-in-up relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-2xl bg-[#faf8f5] shadow-2xl sm:grid-cols-2">
        <button
          type="button"
          onClick={close}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow hover:bg-white"
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
            <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
        <div className="relative h-64 sm:h-full">
          <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="(min-width: 640px) 50vw, 100vw" />
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/40">
            {p.gender} · {p.type.replace("-", " ")}
          </p>
          <h3 className="font-serif-display mt-1 text-2xl font-semibold">{p.name}</h3>
          <div className="mt-2">
            <StarRating rating={p.rating} count={p.reviewCount} />
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-xl font-semibold">{formatPKR(price)}</span>
            {p.salePrice && <span className="text-sm text-black/40 line-through">{formatPKR(p.price)}</span>}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-black/60 line-clamp-3">{p.description}</p>

          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-black/60">
              Size {size && <span className="text-black">— {size}</span>}
            </p>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`rounded-md border px-3 py-1.5 text-xs transition ${
                    size === s ? "border-black bg-black text-white" : "border-black/20 hover:border-black"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-black/60">
              Color {color && <span className="text-black">— {color}</span>}
            </p>
            <div className="flex flex-wrap gap-2">
              {p.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  style={{ backgroundColor: c.hex }}
                  className={`h-7 w-7 rounded-full border-2 transition ${
                    color === c.name ? "border-black scale-110" : "border-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-black/20">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-9 w-9 items-center justify-center">−</button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="flex h-9 w-9 items-center justify-center">+</button>
            </div>
          </div>

          {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

          <div className="mt-5 flex flex-col gap-2.5">
            <button
              onClick={handleAdd}
              className="w-full rounded-full bg-black py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85"
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>
            <Link
              href={`/product/${p.slug}`}
              onClick={close}
              className="w-full rounded-full border border-black/20 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.14em] transition hover:border-black"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
