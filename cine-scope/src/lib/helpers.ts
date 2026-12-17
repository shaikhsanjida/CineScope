export function releaseYear(year: string): string {
  return year.split("-")[0] ?? year
}

export function formatRuntime(runtime: string): string | null {
  const minutes = parseInt(runtime, 10)
  if (Number.isNaN(minutes)) return null
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}m`
  return `${hours}h ${rest}m`
}

export type RatingTier = "high" | "mid" | "low" | "unknown"

export function ratingTier(rating: string): RatingTier {
  const value = parseFloat(rating)
  if (!Number.isFinite(value)) return "unknown"
  if (value >= 7) return "high"
  if (value >= 5) return "mid"
  return "low"
}

export function shortSource(source: string): string {
  if (source === "Internet Movie Database") return "IMDB"
  if (source === "Metacritic") return "Metascore"
  if (source === "Rotten Tomatoes") return "RT"
  return source
}