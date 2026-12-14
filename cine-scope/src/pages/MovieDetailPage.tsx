import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { getMovieById } from "../lib/omdb"
import type { MovieDetail } from "../lib/omdb"

function MovieDetailPage() {
  const { imdbID } = useParams()
  const [movie, setMovie] = useState<MovieDetail | null>(null)
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [error, setError] = useState("")

  useEffect(() => {
    if (!imdbID) return
    let cancelled = false
    setStatus("loading")
    getMovieById(imdbID)
      .then((data) => {
        if (cancelled) return
        setMovie(data)
        setStatus("success")
      })
      .catch((err: unknown) => {
        if (cancelled) return
        setError(err instanceof Error ? err.message : "Could not load this movie")
        setStatus("error")
      })
    return () => {
      cancelled = true
    }
  }, [imdbID])

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center text-slate-400">
        Loading movie...
      </div>
    )
  }

  if (status === "error") {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center">
        <p className="text-red-300">{error}</p>
        <Link to="/" className="mt-4 inline-block text-amber-400 hover:underline">
          Back to search
        </Link>
      </div>
    )
  }

  return (
  <div className="min-h-screen bg-slate-950 text-slate-100">
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link to="/" className="text-sm text-amber-400 hover:underline">
        Back to search
      </Link>
      <h1 className="mt-3 text-3xl font-bold text-white">{movie?.Title}</h1>
      <p className="mt-1 text-slate-400">
        {movie?.Year} - {movie?.Rated} - {movie?.Runtime}
      </p>
      <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">{movie?.Plot}</p>
      <dl className="mt-8 max-w-3xl space-y-2 text-sm">
        {[
          ["Genre", movie?.Genre],
          ["Released", movie?.Released],
          ["Director", movie?.Director],
          ["Writer", movie?.Writer],
          ["Actors", movie?.Actors],
          ["Language", movie?.Language],
          ["Country", movie?.Country],
          ["Awards", movie?.Awards],
          ["IMDb Rating", movie?.imdbRating],
        ].map(([label, value]) => (
          <div key={label} className="flex gap-3 border-b border-slate-800 pb-2">
            <dt className="w-28 shrink-0 text-slate-500">{label}</dt>
            <dd className="text-slate-300">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
)
}

export default MovieDetailPage