"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORY_LIST, ALL_COLORS, formatPKR } from "@/lib/products";
import ProductCard from "@/components/product-card";

const SIZE_GROUPS = ["XS", "S", "M", "L", "XL", "XXL"];
const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under Rs 5,000", min: 0, max: 5000 },
  { label: "Rs 5,000 – 8,000", min: 5000, max: 8000 },
  { label: "Rs 8,000 – 12,000", min: 8000, max: 12000 },
  { label: "Above Rs 12,000", min: 12000, max: Infinity },
];

const SORTS = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
];

const PAGE_SIZE = 8;

export default function ShopClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [categories, setCategories] = useState<string[]>(
    searchParams.get("category") ? [searchParams.get("category") as string] : []
  );
  const [priceRangeIdx, setPriceRangeIdx] = useState(0);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get("category");
    const s = searchParams.get("search");
    if (cat) setCategories([cat]);
    if (s) setSearch(s);
  }, [searchParams]);

  function toggle(arr: string[], setArr: (v: string[]) => void, value: string) {
    setArr(arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]);
    setVisible(PAGE_SIZE);
  }

  function matchesCategory(p: (typeof PRODUCTS)[number]) {
    if (categories.length === 0) return true;
    return categories.some((c) => {
      if (c === "men") return p.gender === "men" || p.gender === "unisex";
      if (c === "women") return p.gender === "women" || p.gender === "unisex";
      if (c === "new-arrivals") return p.isNew;
      if (c === "sale") return Boolean(p.salePrice);
      return p.type === c;
    });
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const range = PRICE_RANGES[priceRangeIdx];

    let list = PRODUCTS.filter((p) => {
      const price = p.salePrice ?? p.price;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q);
      const matchesPrice = price >= range.min && price <= range.max;
      const matchesSize = sizes.length === 0 || p.sizes.some((s) => sizes.includes(s));
      const matchesColor = colors.length === 0 || p.colors.some((c) => colors.includes(c.name));
      return matchesSearch && matchesCategory(p) && matchesPrice && matchesSize && matchesColor;
    });

    list = [...list];
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case "price-desc":
        list.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case "newest":
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, categories, priceRangeIdx, sizes, colors, sort]);

  function clearAll() {
    setSearch("");
    setCategories([]);
    setPriceRangeIdx(0);
    setSizes([]);
    setColors([]);
    setSort("featured");
    setVisible(PAGE_SIZE);
    router.push("/shop");
  }

  const visibleProducts = filtered.slice(0, visible);

  const FiltersPanel = (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-black/70">Category</p>
        <div className="flex flex-col gap-2">
          {CATEGORY_LIST.map((c) => (
            <label key={c.value} className="flex cursor-pointer items-center gap-2.5 text-sm text-black/70">
              <input
                type="checkbox"
                checked={categories.includes(c.value)}
                onChange={() => toggle(categories, setCategories, c.value)}
                className="h-4 w-4 accent-black"
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-black/70">Price</p>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((r, i) => (
            <label key={r.label} className="flex cursor-pointer items-center gap-2.5 text-sm text-black/70">
              <input
                type="radio"
                name="price"
                checked={priceRangeIdx === i}
                onChange={() => {
                  setPriceRangeIdx(i);
                  setVisible(PAGE_SIZE);
                }}
                className="h-4 w-4 accent-black"
              />
              {r.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-black/70">Size</p>
        <div className="flex flex-wrap gap-2">
          {SIZE_GROUPS.map((s) => (
            <button
              key={s}
              onClick={() => toggle(sizes, setSizes, s)}
              className={`rounded-md border px-3 py-1.5 text-xs transition ${
                sizes.includes(s) ? "border-black bg-black text-white" : "border-black/20 hover:border-black"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-black/70">Color</p>
        <div className="flex flex-wrap gap-2.5">
          {ALL_COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => toggle(colors, setColors, c.name)}
              aria-label={c.name}
              title={c.name}
              style={{ backgroundColor: c.hex }}
              className={`h-7 w-7 rounded-full border-2 transition ${
                colors.includes(c.name) ? "border-black scale-110" : "border-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
              }`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={clearAll}
        className="w-full rounded-full border border-black/20 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-black"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">ELVARO Catalogue</p>
        <h1 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">Shop All</h1>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="Search products..."
            className="w-full rounded-full border border-black/15 bg-white px-5 py-2.5 pr-10 text-sm focus:border-black focus:outline-none"
          />
          <svg width="16" height="16" viewBox="0 0 19 19" fill="none" className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40">
            <circle cx="8.2" cy="8.2" r="6.2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="flex items-center gap-2 rounded-full border border-black/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] lg:hidden"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M1 3h14M3.5 8h9M6.5 13h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] focus:border-black focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                Sort: {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">{FiltersPanel}</aside>

        <div>
          <p className="mb-5 text-sm text-black/50">{filtered.length} products found</p>

          {visibleProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 py-24 text-center">
              <p className="text-lg font-medium">No products match your filters.</p>
              <p className="mt-2 text-sm text-black/50">Try adjusting or clearing your filters.</p>
              <button
                onClick={clearAll}
                className="mt-6 rounded-full bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
                {visibleProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              {visible < filtered.length && (
                <div className="mt-12 flex justify-center">
                  <button
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="rounded-full border border-black px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition hover:bg-black hover:text-white"
                  >
                    Load More ({filtered.length - visible} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/40 animate-fade-in"
          />
          <div className="animate-slide-in-left absolute left-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-[#faf8f5] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-lg font-semibold">Filters</p>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            {FiltersPanel}
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-full bg-black py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function formatRangeLabel(min: number, max: number) {
  if (max === Infinity) return `${formatPKR(min)}+`;
  return `${formatPKR(min)} - ${formatPKR(max)}`;
}
