"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/cart-context";
import { useUI } from "@/context/ui-context";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=new-arrivals", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const { count } = useCart();
  const { openCart, toggleMobileMenu, openSearch } = useUI();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-black/10 bg-[#faf8f5]/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.04)]"
          : "border-transparent bg-[#faf8f5]"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5 lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M2 5h18M2 11h18M2 17h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        <Link
          href="/"
          className="font-serif-display select-none text-[22px] font-semibold tracking-[0.18em] text-black sm:text-[26px]"
        >
          ELVARO
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href.split("?")[0] && !link.href.includes("?");
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`link-underline text-[13px] font-medium uppercase tracking-[0.12em] text-black/80 transition hover:text-black ${
                  isActive ? "text-black" : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
              <circle cx="8.2" cy="8.2" r="6.2" stroke="currentColor" strokeWidth="1.4" />
              <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>

          <Link
            href="/account"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5 sm:flex"
          >
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
              <circle cx="9.5" cy="5.7" r="3.2" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M2.8 17c1-3.6 4-5.6 6.7-5.6s5.7 2 6.7 5.6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
              <path
                d="M4 6h11l-1 9.5a1.5 1.5 0 01-1.5 1.35H6.5A1.5 1.5 0 015 15.5L4 6z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path d="M6.5 6V4.8a3 3 0 016 0V6" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            {mounted && count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
