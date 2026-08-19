"use client";

import Link from "next/link";
import { useUI } from "@/context/ui-context";
import { CATEGORY_LIST } from "@/lib/products";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About ELVARO" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" },
];

export default function MobileNav() {
  const { isMobileMenuOpen, closeMobileMenu } = useUI();

  if (!isMobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        aria-label="Close menu"
        onClick={closeMobileMenu}
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px] animate-fade-in"
      />
      <div className="animate-slide-in-left absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-[#faf8f5] shadow-2xl">
        <div className="flex h-[76px] items-center justify-between border-b border-black/10 px-6">
          <span className="font-serif-display text-xl font-semibold tracking-[0.18em]">ELVARO</span>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <nav className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="border-b border-black/5 py-3.5 text-[15px] font-medium uppercase tracking-[0.08em] text-black/90 transition hover:pl-1 hover:text-black"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="mt-8 mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/40">
            Shop by category
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_LIST.map((c) => (
              <Link
                key={c.value}
                href={`/shop?category=${c.value}`}
                onClick={closeMobileMenu}
                className="rounded-full border border-black/15 px-3.5 py-1.5 text-[12px] text-black/75 transition hover:border-black hover:text-black"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-black/10 px-6 py-5 text-[12px] text-black/60">
          <p>Need help? Call us</p>
          <a href="tel:+923168863042" className="font-medium text-black">
            +92 316 8863042
<a
  href="https://wa.me/923168863042"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-2 block font-medium text-green-600"
>
  WhatsApp: 0316 8863042
</a>
          </a>
        </div>
      </div>
    </div>
  );
}
