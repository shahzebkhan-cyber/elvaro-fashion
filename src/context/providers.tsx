"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/context/cart-context";
import { WishlistProvider } from "@/context/wishlist-context";
import { UIProvider } from "@/context/ui-context";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import CartDrawer from "@/components/cart-drawer";
import MobileNav from "@/components/mobile-nav";
import SearchOverlay from "@/components/search-overlay";
import QuickViewModal from "@/components/quick-view-modal";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <UIProvider>
          <SiteHeader />
          <MobileNav />
          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <div className="min-h-screen">{children}</div>
          <SiteFooter />
        </UIProvider>
      </WishlistProvider>
    </CartProvider>
  );
}
