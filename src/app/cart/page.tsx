"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/cart-context";
import { formatPKR } from "@/lib/products";

const FREE_SHIP_THRESHOLD = 15000;
const SHIPPING_FEE = 350;

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, ready } = useCart();
  const shipping = items.length === 0 ? 0 : subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  if (!ready) {
    return <div className="py-32 text-center text-sm text-black/40">Loading your bag...</div>;
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">Step 1 of 2</p>
      <h1 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">Shopping Bag</h1>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-black/15 py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/5">
            <svg width="26" height="26" viewBox="0 0 19 19" fill="none">
              <path d="M4 6h11l-1 9.5a1.5 1.5 0 01-1.5 1.35H6.5A1.5 1.5 0 015 15.5L4 6z" stroke="currentColor" strokeWidth="1.3" />
              <path d="M6.5 6V4.8a3 3 0 016 0V6" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </div>
          <p className="text-lg font-medium">Your bag is empty</p>
          <p className="max-w-xs text-sm text-black/50">Looks like you haven&apos;t added anything yet. Explore our latest collections.</p>
          <Link href="/shop" className="rounded-full bg-black px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <ul className="divide-y divide-black/10 border-y border-black/10">
              {items.map((item) => (
                <li key={item.key} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
                  <div className="relative h-32 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-black/5">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="112px" />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <Link href={`/product/${item.slug}`} className="text-base font-medium hover:underline">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-black/50">Size: {item.size} · Color: {item.color}</p>
                      <p className="mt-1 text-sm font-semibold sm:hidden">{formatPKR(item.price)}</p>
                      <button
                        onClick={() => removeItem(item.key)}
                        className="mt-2 flex items-center gap-1.5 text-xs text-black/45 transition hover:text-red-600"
                      >
                        <svg width="13" height="13" viewBox="0 0 18 18" fill="none">
                          <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-8 sm:justify-end">
                      <div className="flex items-center rounded-full border border-black/20">
                        <button
                          onClick={() => updateQty(item.key, item.qty - 1)}
                          disabled={item.qty <= 1}
                          className="flex h-9 w-9 items-center justify-center disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.key, item.qty + 1)}
                          className="flex h-9 w-9 items-center justify-center"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <p className="hidden w-28 text-right text-base font-semibold sm:block">
                        {formatPKR(item.price * item.qty)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-medium hover:underline">
              ← Continue Shopping
            </Link>
          </div>

          <div className="h-fit rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-black/60">
                <span>Subtotal</span>
                <span className="font-medium text-black">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-black/60">
                <span>Shipping</span>
                <span className="font-medium text-black">{shipping === 0 ? "Free" : formatPKR(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="rounded-lg bg-black/5 px-3 py-2 text-xs text-black/50">
                  Add {formatPKR(FREE_SHIP_THRESHOLD - subtotal)} more to unlock free shipping.
                </p>
              )}
              <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
                <span>Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="mt-6 block w-full rounded-full bg-black py-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85"
            >
              Proceed to Checkout
            </Link>
            <p className="mt-4 text-center text-xs text-black/40">Cash on Delivery available across Pakistan</p>
          </div>
        </div>
      )}
    </div>
  );
}
