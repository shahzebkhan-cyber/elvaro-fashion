"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useUI } from "@/context/ui-context";
import { PRODUCTS, formatPKR } from "@/lib/products";

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!isSearchOpen) setQuery("");
  }, [isSearchOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeSearch();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  function goToShop() {
    if (!query.trim()) return;
    router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
    closeSearch();
  }

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        aria-label="Close search"
        onClick={closeSearch}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
      />
      <div className="animate-fade-in-up relative mx-auto mt-16 w-[92%] max-w-2xl rounded-2xl bg-[#faf8f5] p-6 shadow-2xl sm:mt-24 sm:p-8">
        <div className="flex items-center gap-3 border-b border-black/15 pb-4">
          <svg width="20" height="20" viewBox="0 0 19 19" fill="none" className="text-black/50">
            <circle cx="8.2" cy="8.2" r="6.2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && goToShop()}
            placeholder="Search for products, categories..."
            className="w-full bg-transparent text-base placeholder:text-black/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close"
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full hover:bg-black/5"
          >
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
              <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-4 max-h-[60vh] overflow-y-auto">
          {query.trim() === "" && (
            <p className="py-6 text-center text-sm text-black/40">
              Try “hoodie”, “jeans”, “dress” or “accessories”
            </p>
          )}
          {query.trim() !== "" && results.length === 0 && (
            <p className="py-6 text-center text-sm text-black/40">No products found for “{query}”.</p>
          )}
          <ul className="divide-y divide-black/5">
            {results.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/product/${p.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-4 py-3 transition hover:bg-black/[0.03]"
                >
                  <div className="relative h-14 w-12 flex-shrink-0 overflow-hidden rounded-md bg-black/5">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="48px" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs capitalize text-black/45">{p.gender} · {p.type.replace("-", " ")}</p>
                  </div>
                  <p className="text-sm font-semibold">{formatPKR(p.salePrice ?? p.price)}</p>
                </Link>
              </li>
            ))}
          </ul>
          {results.length > 0 && (
            <button
              onClick={goToShop}
              className="mt-3 w-full rounded-full border border-black/20 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-black"
            >
              View all results
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
