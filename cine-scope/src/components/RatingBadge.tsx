import { ratingTier, type RatingTier } from "../lib/helpers"

const TIER_CLASSES: Record<RatingTier, string> = {
  high: "bg-emerald-500/15 text-emerald-300",
  mid: "bg-amber-500/15 text-amber-300",
  low: "bg-rose-500/15 text-rose-300",
  unknown: "bg-slate-700/50 text-slate-400",
}

function RatingBadge({ rating }: { rating: string }) {
  if (rating === "N/A") return null
  return (
    <span
      className={`rounded px-1.5 py-0.5 text-xs font-semibold ${TIER_CLASSES[ratingTier(rating)]}`}
    >
      ★ {rating}
    </span>
  )
}

export default RatingBadge