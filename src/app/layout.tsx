import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Providers from "@/context/providers";

export const metadata: Metadata = {
  title: "ELVARO — Modern Premium Fashion",
  description:
    "ELVARO is a modern premium clothing brand offering considered essentials — tees, shirts, hoodies, denim and accessories crafted for the modern wardrobe.",
  keywords: [
    "ELVARO",
    "premium fashion",
    "clothing brand Pakistan",
    "men's clothing",
    "women's clothing",
    "online fashion store",
  ],
  openGraph: {
    title: "ELVARO — Modern Premium Fashion",
    description: "Considered essentials for the modern wardrobe.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#faf8f5] text-black antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}