export default function StarRating({
  rating,
  count,
  size = 13,
}: {
  rating: number;
  count?: number;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = rating >= i + 1;
          const half = !filled && rating > i && rating < i + 1;
          return (
            <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="none">
              <defs>
                <linearGradient id={`star-${i}-${size}`}>
                  <stop offset={half ? "50%" : filled ? "100%" : "0%"} stopColor="#111111" />
                  <stop offset={half ? "50%" : filled ? "100%" : "0%"} stopColor="transparent" />
                </linearGradient>
              </defs>
              <path
                d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6-4.4-4.1 6-.7L10 1.5z"
                fill={`url(#star-${i}-${size})`}
                stroke="#111111"
                strokeWidth="1"
              />
            </svg>
          );
        })}
      </div>
      {typeof count === "number" && <span className="text-xs text-black/45">({count})</span>}
    </div>
  );
}
