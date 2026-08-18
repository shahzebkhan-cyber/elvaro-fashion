"use client";

import Link from "next/link";
import Image from "next/image";
import { useUI } from "@/context/ui-context";
import { useCart } from "@/context/cart-context";
import { formatPKR } from "@/lib/products";

const FREE_SHIP_THRESHOLD = 15000;
const SHIPPING_FEE = 350;

export default function CartDrawer() {
  const { isCartOpen, closeCart } = useUI();
  const { items, updateQty, removeItem, subtotal } = useCart();

  if (!isCartOpen) return null;

  const shipping = items.length === 0 ? 0 : subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px] animate-fade-in"
      />
      <div className="animate-slide-in-right absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#faf8f5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <h2 className="font-serif-display text-lg font-semibold tracking-wide">
            Your Bag {items.length > 0 && <span className="text-black/40">({items.length})</span>}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5"
          >
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/5">
              <svg width="26" height="26" viewBox="0 0 19 19" fill="none">
                <path d="M4 6h11l-1 9.5a1.5 1.5 0 01-1.5 1.35H6.5A1.5 1.5 0 015 15.5L4 6z" stroke="currentColor" strokeWidth="1.3" />
                <path d="M6.5 6V4.8a3 3 0 016 0V6" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </div>
            <p className="text-sm text-black/60">Your bag is currently empty.</p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="rounded-full bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-black/85"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-black/10">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-black/5">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium leading-snug">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label="Remove item"
                          className="text-black/40 transition hover:text-black"
                        >
                          <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                            <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-black/50">
                        Size: {item.size} · Color: {item.color}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-full border border-black/15">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, item.qty - 1)}
                            className="flex h-7 w-7 items-center justify-center text-sm disabled:opacity-30"
                            disabled={item.qty <= 1}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, item.qty + 1)}
                            className="flex h-7 w-7 items-center justify-center text-sm"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-sm font-semibold">{formatPKR(item.price * item.qty)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-black/10 px-6 py-5">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-black/60">
                  <span>Subtotal</span>
                  <span className="text-black font-medium">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-black/60">
                  <span>Shipping</span>
                  <span className="text-black font-medium">
                    {shipping === 0 ? "Free" : formatPKR(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-[11px] text-black/40">
                    Add {formatPKR(FREE_SHIP_THRESHOLD - subtotal)} more for free shipping.
                  </p>
                )}
                <div className="flex justify-between border-t border-black/10 pt-2 text-base font-semibold">
                  <span>Total</span>
                  <span>{formatPKR(total)}</span>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full rounded-full bg-black py-3.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85"
                >
                  Checkout
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className="w-full rounded-full border border-black/20 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:border-black"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
