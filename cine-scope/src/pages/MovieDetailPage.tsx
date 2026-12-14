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

  const infoRows = [
    ["Director", movie?.Director],
    ["Writer", movie?.Writer],
    ["Actors", movie?.Actors],
    ["Language", movie?.Language],
    ["Country", movie?.Country],
    ["Awards", movie?.Awards],
  ].filter(([, value]) => value && value !== "N/A") as [string, string][]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <Link to="/" className="text-sm text-amber-400 hover:underline">
          Back to search
        </Link>

        <div className="mt-6 grid gap-8 md:grid-cols-[240px_1fr]">
          <div>
            {movie?.Poster && movie.Poster !== "N/A" ? (
              <img
                src={movie.Poster}
                alt={`Poster of ${movie?.Title}`}
                onError={(e) => {
                  e.currentTarget.src =
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='360'%3E%3Crect width='100%25' height='100%25' fill='%23334155'/%3E%3C/svg%3E"
                }}
                className="w-full rounded-lg border border-slate-800"
              />
            ) : (
              <div className="flex h-[360px] w-full items-center justify-center rounded-lg border border-slate-800 bg-slate-800 text-4xl">
                <span role="img" aria-label="No poster available">
                  🎬
                </span>
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white">{movie?.Title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-800 px-2 py-0.5 text-sm text-slate-300">
                {movie?.Year}
              </span>
              {movie?.Rated !== "N/A" && (
                <span className="rounded border border-slate-700 px-2 py-0.5 text-sm text-slate-300">
                  {movie?.Rated}
                </span>
              )}
              {movie?.Runtime !== "N/A" && (
                <span className="rounded bg-slate-800 px-2 py-0.5 text-sm text-slate-300">
                  {movie?.Runtime}
                </span>
              )}
              {movie?.imdbRating && movie.imdbRating !== "N/A" && (
                <span className="rounded bg-amber-400/10 px-2 py-0.5 text-sm font-semibold text-amber-400">
                  ★ {movie.imdbRating}
                </span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {movie?.Genre !== "N/A" &&
                movie?.Genre.split(", ").map((g) => (
                  <span key={g} className="rounded-full bg-sky-500/10 px-3 py-1 text-xs text-sky-300">
                    {g}
                  </span>
                ))}
            </div>
            <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">{movie?.Plot}</p>
            <dl className="mt-8 max-w-3xl space-y-2 text-sm">
              {infoRows.map(([label, value]) => (
                <div key={label} className="flex gap-3 border-b border-slate-800 pb-2">
                  <dt className="w-28 shrink-0 text-slate-500">{label}</dt>
                  <dd className="text-slate-300">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailPage