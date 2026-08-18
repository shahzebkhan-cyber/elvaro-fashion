import { PRODUCTS } from "@/lib/products";
import Hero from "@/components/home/hero";
import FeaturedCollections from "@/components/home/featured-collections";
import ProductRow from "@/components/home/product-row";
import PromoBanner from "@/components/home/promo-banner";
import BrandIntro from "@/components/home/brand-intro";
import Reviews from "@/components/home/reviews";
import NewsletterSection from "@/components/home/newsletter-section";

export default function HomePage() {
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <main>
      <Hero />
      <FeaturedCollections />
      <ProductRow
        title="New Arrivals"
        subtitle="Just Dropped"
        products={newArrivals}
        viewAllHref="/shop?category=new-arrivals"
      />
      <PromoBanner />
      <ProductRow
        title="Best Sellers"
        subtitle="Customer Favourites"
        products={bestSellers}
        viewAllHref="/shop?category=sale"
      />
      <BrandIntro />
      <Reviews />
      <NewsletterSection />
    </main>
  );
}
