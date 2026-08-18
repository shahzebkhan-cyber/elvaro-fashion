import StarRating from "@/components/star-rating";

const REVIEWS = [
  {
    name: "Ayesha K.",
    location: "Lahore",
    rating: 5,
    text: "The fabric quality is unlike anything I've bought locally. The oversized tee fits exactly as pictured and the packaging felt genuinely premium.",
  },
  {
    name: "Hamza R.",
    location: "Karachi",
    rating: 5,
    text: "Ordered the essential hoodie and the tapered jeans — both fit perfectly. ELVARO has become my go-to for everyday staples.",
  },
  {
    name: "Sana M.",
    location: "Islamabad",
    rating: 4.5,
    text: "Beautiful, minimal designs that actually last. The wrap dress is elegant enough for dinners and comfortable enough for the whole day.",
  },
  {
    name: "Bilal A.",
    location: "Faisalabad",
    rating: 5,
    text: "Fast delivery, true-to-size fit, and the customer support team helped me pick the right size over WhatsApp. Highly recommend.",
  },
];

export default function Reviews() {
  return (
    <section className="bg-black py-20 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">Testimonials</p>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold sm:text-4xl">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r) => (
            <div key={r.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <StarRating rating={r.rating} />
              <p className="mt-4 text-sm leading-relaxed text-white/75">&ldquo;{r.text}&rdquo;</p>
              <p className="mt-5 text-sm font-semibold">{r.name}</p>
              <p className="text-xs text-white/40">{r.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
