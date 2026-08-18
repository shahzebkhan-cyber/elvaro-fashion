"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";
import { formatPKR } from "@/lib/products";

const FREE_SHIP_THRESHOLD = 15000;
const SHIPPING_FEE = 350;

const PROVINCES = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Gilgit-Baltistan",
  "Azad Jammu & Kashmir",
  "Islamabad Capital Territory",
];

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  notes: string;
};

const initialForm: FormState = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  province: "",
  postalCode: "",
  notes: "",
};

export default function CheckoutPage() {
  const { items, subtotal, clearCart, ready } = useCart();
  const router = useRouter();

  const [form, setForm] = useState<FormState>(initialForm);
  const [payment, setPayment] = useState<"cod" | "bank">("cod");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState("");

  const shipping = items.length === 0 ? 0 : subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const orderedItems = useMemo(() => items, [items]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone.trim())) next.phone = "Enter a valid phone number.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.address.trim()) next.address = "Address is required.";
    if (!form.city.trim()) next.city = "City is required.";
    if (!form.province) next.province = "Please select a province.";
    if (!/^[0-9]{4,6}$/.test(form.postalCode.trim())) next.postalCode = "Enter a valid postal code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");
    if (items.length === 0) {
      setSubmitError("Your cart is empty.");
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          paymentMethod: payment,
          items: orderedItems.map((i) => ({
            name: i.name,
            size: i.size,
            color: i.color,
            qty: i.qty,
            price: i.price,
          })),
          subtotal,
          shipping,
          total,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to place order");
      setOrderNumber(data.orderNumber);
      clearCart();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) {
    return <div className="py-32 text-center text-sm text-black/40">Loading checkout...</div>;
  }

  if (orderNumber) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <div className="animate-fade-in-up flex h-20 w-20 items-center justify-center rounded-full bg-black">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <path d="M4 12.5l5 5L20 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="font-serif-display animate-fade-in-up delay-1 mt-8 text-3xl font-semibold sm:text-4xl">
          Order Placed Successfully!
        </h1>
        <p className="animate-fade-in-up delay-2 mt-4 text-sm leading-relaxed text-black/60">
          Thank you for shopping with ELVARO. Your order has been confirmed and will be
          processed shortly. A confirmation email has been noted for
          <span className="font-medium text-black"> {form.email}</span>.
        </p>
        <div className="animate-fade-in-up delay-3 mt-6 rounded-2xl border border-black/10 bg-white px-8 py-5">
          <p className="text-xs uppercase tracking-[0.14em] text-black/40">Order Number</p>
          <p className="mt-1 text-xl font-semibold">{orderNumber}</p>
        </div>
        <p className="animate-fade-in-up delay-3 mt-4 text-sm text-black/60">
          Payment Method: <span className="font-medium text-black">{payment === "cod" ? "Cash on Delivery" : "Bank Transfer"}</span>
        </p>
        <p className="animate-fade-in-up delay-4 mt-1 text-sm text-black/60">
          Total Paid: <span className="font-medium text-black">{formatPKR(total)}</span>
        </p>
        <div className="animate-fade-in-up delay-4 mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="rounded-full bg-black px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85">
            Continue Shopping
          </Link>
          <Link href="/" className="rounded-full border border-black/20 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition hover:border-black">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-28 text-center">
        <p className="text-lg font-medium">Your cart is empty</p>
        <p className="mt-2 text-sm text-black/50">Add some products before proceeding to checkout.</p>
        <Link href="/shop" className="mt-6 rounded-full bg-black px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/40">Step 2 of 2</p>
      <h1 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">Checkout</h1>

      <form onSubmit={placeOrder} className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">Contact & Shipping Details</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full Name" error={errors.fullName}>
                <input
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  placeholder="e.g. Ahmed Khan"
                  className={inputClass(!!errors.fullName)}
                />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="03xx-xxxxxxx"
                  className={inputClass(!!errors.phone)}
                />
              </Field>
              <Field label="Email Address" error={errors.email} full>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass(!!errors.email)}
                />
              </Field>
              <Field label="Complete Address" error={errors.address} full>
                <textarea
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  placeholder="House #, Street, Area"
                  rows={3}
                  className={inputClass(!!errors.address)}
                />
              </Field>
              <Field label="City" error={errors.city}>
                <input
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="e.g. Lahore"
                  className={inputClass(!!errors.city)}
                />
              </Field>
              <Field label="Province" error={errors.province}>
                <select
                  value={form.province}
                  onChange={(e) => update("province", e.target.value)}
                  className={inputClass(!!errors.province)}
                >
                  <option value="">Select province</option>
                  {PROVINCES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </Field>
              <Field label="Postal Code" error={errors.postalCode}>
                <input
                  value={form.postalCode}
                  onChange={(e) => update("postalCode", e.target.value)}
                  placeholder="e.g. 54000"
                  className={inputClass(!!errors.postalCode)}
                />
              </Field>
              <Field label="Order Notes (optional)">
                <input
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Delivery instructions"
                  className={inputClass(false)}
                />
              </Field>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">Payment Method</h2>
            <div className="mt-4 space-y-3">
              <label
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-5 py-4 transition ${
                  payment === "cod" ? "border-black bg-black/5" : "border-black/15"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input type="radio" checked={payment === "cod"} onChange={() => setPayment("cod")} className="h-4 w-4 accent-black" />
                  <span>
                    <span className="block text-sm font-medium">Cash on Delivery</span>
                    <span className="block text-xs text-black/50">Pay with cash when your order arrives.</span>
                  </span>
                </span>
                <span className="text-xl">💵</span>
              </label>
              <label
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-5 py-4 transition ${
                  payment === "bank" ? "border-black bg-black/5" : "border-black/15"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input type="radio" checked={payment === "bank"} onChange={() => setPayment("bank")} className="h-4 w-4 accent-black" />
                  <span>
                    <span className="block text-sm font-medium">Bank Transfer</span>
                    <span className="block text-xs text-black/50">Transfer to our bank account, details sent via email.</span>
                  </span>
                </span>
                <span className="text-xl">🏦</span>
              </label>
            </div>
          </section>

          {submitError && <p className="text-sm text-red-600">{submitError}</p>}
        </div>

        <div className="h-fit rounded-2xl border border-black/10 bg-white p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <ul className="mt-4 max-h-64 space-y-4 overflow-y-auto pr-1">
            {orderedItems.map((item) => (
              <li key={item.key} className="flex gap-3">
                <div className="relative h-16 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-black/5">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] text-white">
                    {item.qty}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium leading-snug">{item.name}</p>
                  <p className="text-xs text-black/45">{item.size} · {item.color}</p>
                </div>
                <p className="text-sm font-semibold">{formatPKR(item.price * item.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2.5 border-t border-black/10 pt-4 text-sm">
            <div className="flex justify-between text-black/60">
              <span>Subtotal</span>
              <span className="font-medium text-black">{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-black/60">
              <span>Delivery Charges</span>
              <span className="font-medium text-black">{shipping === 0 ? "Free" : formatPKR(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
              <span>Total Amount</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-full bg-black py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-black/85 disabled:opacity-60"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </button>
          <Link href="/cart" className="mt-3 block text-center text-xs font-medium text-black/50 hover:text-black">
            ← Back to Bag
          </Link>
        </div>
      </form>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-lg border bg-[#faf8f5] px-4 py-3 text-sm focus:outline-none ${
    hasError ? "border-red-400" : "border-black/15 focus:border-black"
  }`;
}

function Field({
  label,
  error,
  full,
  children,
}: {
  label: string;
  error?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.06em] text-black/60">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
