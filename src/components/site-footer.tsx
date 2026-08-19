"use client";

import Link from "next/link";
import { useState } from "react";

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer className="border-t border-black/10 bg-black text-white/80">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <p className="font-serif-display text-2xl font-semibold tracking-[0.18em] text-white">ELVARO</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              ELVARO crafts considered, modern essentials for those who value quiet luxury —
              precision tailoring, premium fabrications, and timeless design.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "TikTok", href: "https://tiktok.com" },
                { label: "WhatsApp", href: "https://wa.me/923168863042" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[11px] transition hover:border-white hover:bg-white hover:text-black"
                >
                  {s.label.slice(0, 1)}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">Shop</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><Link className="hover:text-white" href="/shop?category=men">Men</Link></li>
              <li><Link className="hover:text-white" href="/shop?category=women">Women</Link></li>
              <li><Link className="hover:text-white" href="/shop?category=new-arrivals">New Arrivals</Link></li>
              <li><Link className="hover:text-white" href="/shop?category=sale">Sale</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><Link className="hover:text-white" href="/about">About ELVARO</Link></li>
              <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
              <li><Link className="hover:text-white" href="/shop">Shop All</Link></li>
              <li><Link className="hover:text-white" href="/cart">Cart</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">Stay in touch</p>
            <p className="mt-4 text-sm text-white/60">Subscribe for early access to new drops and private sales.</p>
            <form onSubmit={subscribe} className="mt-4 flex items-center border-b border-white/30 pb-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button type="submit" aria-label="Subscribe" className="text-sm font-medium text-white">
                →
              </button>
            </form>
            {status === "done" && <p className="mt-2 text-xs text-emerald-400">Thank you for subscribing!</p>}
            {status === "error" && <p className="mt-2 text-xs text-red-400">Please enter a valid email.</p>}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} ELVARO. All rights reserved.</p>
          <p>Designed for the modern wardrobe · Made with care</p>
        </div>
      </div>
    </footer>
  );
}
