import { Suspense } from "react";
import type { Metadata } from "next";
import ShopClient from "@/components/shop/shop-client";

export const metadata: Metadata = {
  title: "Shop All | ELVARO",
  description: "Browse the full ELVARO catalogue — men's & women's essentials, denim, hoodies and accessories.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-32 text-center text-sm text-black/40">Loading catalogue...</div>}>
      <ShopClient />
    </Suspense>
  );
}
