"use client";

import { useState } from "react";

export default function NewsletterSection() {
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
      if (!res.ok) throw new Error();
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
      <div className="rounded-3xl bg-[#111111] px-6 py-16 text-center text-white sm:px-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#d8c08e]">Join The List</p>
        <h2 className="font-serif-display mx-auto mt-3 max-w-lg text-balance text-3xl font-semibold sm:text-4xl">
          Be first to know about new arrivals & private sales
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/60">
          Subscribe to the ELVARO newsletter and receive 10% off your first order.
        </p>
        <form onSubmit={subscribe} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="w-full flex-1 rounded-full border border-white/25 bg-transparent px-5 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="whitespace-nowrap rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-white/90 disabled:opacity-60"
          >
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
        {status === "done" && <p className="mt-3 text-xs text-emerald-400">Welcome to ELVARO — check your inbox soon!</p>}
        {status === "error" && <p className="mt-3 text-xs text-red-400">Please enter a valid email address.</p>}
      </div>
    </section>
  );
}
