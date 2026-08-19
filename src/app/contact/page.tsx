"use client";

import { useState } from "react";

const CONTACT_INFO = [
  {
    label: "Phone",
    value: "+92 316 8863042",
    href: "tel:+923168863042",
    icon: "phone",
  },
  {
    label: "Email",
    value: "shahzebkhan031688@gmail.com",
    href: "mailto:shahzebkhan031688@gmail.com",
    icon: "mail",
  },
  {
    label: "WhatsApp",
    value: "+92 316 8863042",
    href: "https://wa.me/923168863042",
    icon: "whatsapp",
  },
];

const HOURS = [
  { day: "Monday – Friday", time: "10:00 AM – 9:00 PM" },
  { day: "Saturday", time: "11:00 AM – 8:00 PM" },
  { day: "Sunday", time: "12:00 PM – 6:00 PM" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email and message.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("done");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-10">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">Get In Touch</p>
        <h1 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">We&apos;d Love to Hear From You</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm text-black/60">
          Questions about an order, sizing, or a collaboration? Reach out — our team typically responds within a few hours.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_420px]">
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-black/10 bg-white p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.06em] text-black/60">Full Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Your name"
                className="w-full rounded-lg border border-black/15 bg-[#faf8f5] px-4 py-3 text-sm focus:border-black focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.06em] text-black/60">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-black/15 bg-[#faf8f5] px-4 py-3 text-sm focus:border-black focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.06em] text-black/60">Subject</label>
            <input
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              placeholder="How can we help?"
              className="w-full rounded-lg border border-black/15 bg-[#faf8f5] px-4 py-3 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.06em] text-black/60">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Tell us more..."
              rows={6}
              className="w-full rounded-lg border border-black/15 bg-[#faf8f5] px-4 py-3 text-sm focus:border-black focus:outline-none"
            />
          </div>
          {status === "error" && <p className="text-sm text-red-600">{errorMsg}</p>}
          {status === "done" && <p className="text-sm text-emerald-600">Thank you! Your message has been sent — we&apos;ll be in touch soon.</p>}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-full bg-black py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85 disabled:opacity-60 sm:w-auto sm:px-10"
          >
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-2xl border border-black/10 bg-white p-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">Contact Information</h2>
            <div className="mt-5 space-y-4">
              {CONTACT_INFO.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.icon === "whatsapp" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-xl p-2 transition hover:bg-black/5"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-black text-white">
                    <ContactIcon type={c.icon} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-black/40">{c.label}</span>
                    <span className="block text-sm font-medium">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">Business Hours</h2>
            <div className="mt-5 space-y-3">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between text-sm">
                  <span className="text-black/60">{h.day}</span>
                  <span className="font-medium">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">Follow ELVARO</h2>
            <div className="mt-4 flex gap-3">
              {["Instagram", "Facebook", "TikTok", "Pinterest"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-xs font-semibold transition hover:border-black hover:bg-black hover:text-white"
                >
                  {s.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactIcon({ type }: { type: string }) {
  if (type === "phone")
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path d="M4 3h3l1.5 4-2 1.5a11 11 0 005 5l1.5-2 4 1.5v3a1 1 0 01-1 1C9.5 17 3 10.5 3 4a1 1 0 011-1z" stroke="white" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    );
  if (type === "mail")
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" stroke="white" strokeWidth="1.3" />
        <path d="M3 5.5l7 5.5 7-5.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M10 2.5a7.5 7.5 0 00-6.4 11.4L2.5 17.5l3.7-1a7.5 7.5 0 100-14z" stroke="white" strokeWidth="1.3" />
      <path d="M7 8.5c0 3 2.5 5.5 5.5 5.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}