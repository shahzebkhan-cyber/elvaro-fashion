"use client";

import Link from "next/link";
import { useState } from "react";

export default function AccountPage() {
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(
      tab === "signin"
        ? "Account sign-in is coming soon. You can check out as a guest — no account required!"
        : "Thanks for your interest! Account creation is launching soon. Feel free to place your order as a guest in the meantime."
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">My Account</p>
      <h1 className="font-serif-display mt-2 text-center text-3xl font-semibold">
        {tab === "signin" ? "Welcome Back" : "Create Account"}
      </h1>

      <div className="mt-8 flex rounded-full border border-black/15 p-1">
        <button
          onClick={() => { setTab("signin"); setMessage(""); }}
          className={`flex-1 rounded-full py-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
            tab === "signin" ? "bg-black text-white" : "text-black/60"
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => { setTab("signup"); setMessage(""); }}
          className={`flex-1 rounded-full py-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
            tab === "signup" ? "bg-black text-white" : "text-black/60"
          }`}
        >
          Create Account
        </button>
      </div>

      <form onSubmit={submit} className="mt-8 space-y-4">
        {tab === "signup" && (
          <input required placeholder="Full Name" className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm focus:border-black focus:outline-none" />
        )}
        <input required type="email" placeholder="Email Address" className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm focus:border-black focus:outline-none" />
        <input required type="password" placeholder="Password" className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm focus:border-black focus:outline-none" />
        <button type="submit" className="w-full rounded-full bg-black py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85">
          {tab === "signin" ? "Sign In" : "Create Account"}
        </button>
      </form>

      {message && (
        <div className="mt-5 rounded-xl bg-black/5 p-4 text-center text-sm text-black/70">
          {message}
          <div className="mt-3">
            <Link href="/shop" className="font-semibold text-black underline underline-offset-2">
              Continue as Guest →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
