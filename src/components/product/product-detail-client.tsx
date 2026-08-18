"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { formatPKR } from "@/lib/products";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useUI } from "@/context/ui-context";
import StarRating from "@/components/star-rating";
import ProductCard from "@/components/product-card";

const SAMPLE_REVIEWS = [
  { name: "Zainab F.", days: 3, text: "Exceeded expectations — the fit is true to size and the fabric feels premium. Definitely repurchasing." },
  { name: "Omar S.", days: 9, text: "Great quality for the price. Delivery was quick and the packaging was beautiful." },
  { name: "Mahnoor T.", days: 21, text: "Love the color and finish. Only wish it came in more sizes, but overall a fantastic piece." },
];

const TABS = ["Description", "Details", "Size Guide", "Reviews"] as const;

export default function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { openCart } = useUI();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<(typeof TABS)[number]>("Description");
  const [added, setAdded] = useState(false);

  const price = product.salePrice ?? product.price;
  const discountPct = product.salePrice
    ? Math.round(100 - (product.salePrice / product.price) * 100)
    : 0;
  const wished = has(product.id);

  function validate() {
    if (!size) {
      setError("Please select a size.");
      return false;
    }
    if (!color) {
      setError("Please select a color.");
      return false;
    }
    setError("");
    return true;
  }

  function handleAddToCart() {
    if (!validate() || !size || !color) return;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price,
        size,
        color,
      },
      qty
    );
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 1500);
  }

  function handleBuyNow() {
    if (!validate() || !size || !color) return;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price,
        size,
        color,
      },
      qty
    );
    router.push("/checkout");
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <nav className="mb-8 text-xs text-black/45">
        <Link href="/" className="hover:text-black">Home</Link> /{" "}
        <Link href="/shop" className="hover:text-black">Shop</Link> /{" "}
        <span className="text-black/70">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-black/5">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {product.isNew && (
              <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                New
              </span>
            )}
            {product.salePrice && (
              <span className="absolute left-4 top-12 rounded-full bg-[#b8975a] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                -{discountPct}%
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  onClick={() => setActiveImage(i)}
                  className={`relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    activeImage === i ? "border-black" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/40">
            {product.gender} · {product.type.replace("-", " ")}
          </p>
          <h1 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">{product.name}</h1>
          <div className="mt-3">
            <StarRating rating={product.rating} count={product.reviewCount} size={15} />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold">{formatPKR(price)}</span>
            {product.salePrice && (
              <>
                <span className="text-base text-black/40 line-through">{formatPKR(product.price)}</span>
                <span className="rounded-full bg-[#b8975a]/15 px-2.5 py-1 text-xs font-semibold text-[#8a6c33]">
                  Save {formatPKR(product.price - product.salePrice)}
                </span>
              </>
            )}
          </div>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-black/60">{product.description}</p>

          <div className="mt-6">
            <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-black/70">
              Size {size && <span className="font-normal normal-case text-black/50">Selected: {size}</span>}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-[46px] rounded-lg border px-3 py-2 text-sm transition ${
                    size === s ? "border-black bg-black text-white" : "border-black/20 hover:border-black"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              onClick={() => setTab("Size Guide")}
              className="mt-2 text-xs font-medium text-black/50 underline underline-offset-2 hover:text-black"
            >
              View Size Guide
            </button>
          </div>

          <div className="mt-6">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-black/70">
              Color {color && <span className="font-normal normal-case text-black/50">Selected: {color}</span>}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  title={c.name}
                  style={{ backgroundColor: c.hex }}
                  className={`h-9 w-9 rounded-full border-2 transition ${
                    color === c.name ? "border-black scale-110" : "border-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-black/70">Quantity</p>
            <div className="flex items-center rounded-full border border-black/20">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-10 w-10 items-center justify-center text-base">−</button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="flex h-10 w-10 items-center justify-center text-base">+</button>
            </div>
            <span className="text-xs text-black/40">{product.stock} in stock</span>
          </div>

          {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAddToCart}
              className="flex-1 rounded-full border border-black py-4 text-xs font-semibold uppercase tracking-[0.14em] transition hover:bg-black hover:text-white"
            >
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 rounded-full bg-black py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85"
            >
              Buy Now
            </button>
            <button
              onClick={() => toggle(product.id)}
              aria-label="Toggle wishlist"
              className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full border border-black/20 transition hover:border-black"
            >
              <svg width="18" height="18" viewBox="0 0 20 18" fill={wished ? "#111111" : "none"}>
                <path d="M10 17S1.5 12 1.5 6.2A4.2 4.2 0 0110 4a4.2 4.2 0 018.5 2.2C18.5 12 10 17 10 17z" stroke="#111111" strokeWidth="1.3" />
              </svg>
            </button>
          </div>

          <div className="mt-6 flex items-center gap-6 border-t border-black/10 pt-5 text-xs text-black/50">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M2 6h12l4 4v6h-2M2 6v10h2m0 0a2 2 0 104 0m-4 0h10m0 0a2 2 0 104 0" stroke="currentColor" strokeWidth="1.2"/></svg>
              Free shipping on orders over Rs 15,000
            </div>
          </div>
          <div className="mt-2 flex items-center gap-6 text-xs text-black/50">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M10 2l7 3v5c0 4.4-3 8.4-7 9-4-.6-7-4.6-7-9V5l7-3z" stroke="currentColor" strokeWidth="1.2"/></svg>
              7-day easy exchange · Cash on Delivery available
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 border-t border-black/10 pt-10">
        <div className="flex flex-wrap gap-6 border-b border-black/10">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative pb-4 text-sm font-medium uppercase tracking-[0.08em] transition ${
                tab === t ? "text-black" : "text-black/40 hover:text-black/70"
              }`}
            >
              {t}
              {tab === t && <span className="absolute inset-x-0 -bottom-px h-[2px] bg-black" />}
            </button>
          ))}
        </div>

        <div className="max-w-3xl py-8 text-sm leading-relaxed text-black/70">
          {tab === "Description" && <p>{product.description}</p>}

          {tab === "Details" && (
            <ul className="list-disc space-y-2 pl-5">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
              <li>SKU: {product.sku}</li>
            </ul>
          )}

          {tab === "Size Guide" && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-black/15 text-xs uppercase tracking-wide text-black/50">
                    <th className="py-2 pr-4">Size</th>
                    <th className="py-2 pr-4">Chest (in)</th>
                    <th className="py-2 pr-4">Waist (in)</th>
                    <th className="py-2">Length (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["XS", "34", "28", "26"],
                    ["S", "36", "30", "27"],
                    ["M", "38", "32", "28"],
                    ["L", "40", "34", "29"],
                    ["XL", "42", "36", "30"],
                    ["XXL", "44", "38", "31"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-b border-black/5">
                      {row.map((cell, i) => (
                        <td key={i} className="py-2.5 pr-4 text-black/70">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs text-black/45">
                Measurements are approximate. For a relaxed fit, we recommend sizing up.
              </p>
            </div>
          )}

          {tab === "Reviews" && (
            <div>
              <div className="mb-6 flex items-center gap-4">
                <p className="text-3xl font-semibold">{product.rating.toFixed(1)}</p>
                <div>
                  <StarRating rating={product.rating} size={16} />
                  <p className="mt-1 text-xs text-black/45">Based on {product.reviewCount} reviews</p>
                </div>
              </div>
              <div className="space-y-6">
                {SAMPLE_REVIEWS.map((r) => (
                  <div key={r.name} className="border-b border-black/10 pb-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">{r.name}</p>
                      <p className="text-xs text-black/40">{r.days} days ago</p>
                    </div>
                    <StarRating rating={5} />
                    <p className="mt-2 text-sm text-black/65">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16 border-t border-black/10 pt-12">
          <h2 className="font-serif-display mb-8 text-2xl font-semibold sm:text-3xl">You May Also Like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
