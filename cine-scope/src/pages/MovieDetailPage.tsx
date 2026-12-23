import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import RatingBadge from "../components/RatingBadge"
import { formatRuntime, releaseYear, shortSource } from "../lib/helpers"
import { getMovieById } from "../lib/omdb"
import type { MovieDetail, MovieSummary } from "../lib/omdb"

interface MovieDetailPageProps {
  isFavorite: (imdbID: string) => boolean
  onToggleFavorite: (movie: MovieSummary) => void
}

function MovieDetailPage({ isFavorite, onToggleFavorite }: MovieDetailPageProps) {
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
        <div className="mt-4 flex justify-center gap-3">
          <button
            onClick={() => {
              setStatus("loading")
              if (!imdbID) return
              getMovieById(imdbID)
                .then((data) => {
                  setMovie(data)
                  setStatus("success")
                })
                .catch(() => setStatus("error"))
            }}
            className="rounded-lg bg-amber-400 px-5 py-2 font-semibold text-slate-900 hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
          >
            Try again
          </button>
          <Link
            to="/"
            className="rounded-lg border border-slate-700 px-5 py-2 text-slate-300 hover:border-slate-500 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
          >
            Back to search
          </Link>
        </div>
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

  const saved = movie ? isFavorite(movie.imdbID) : false
  const formattedRuntime = movie?.Runtime ? formatRuntime(movie.Runtime) : null

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        <div>
          {movie?.Poster && movie.Poster !== "N/A" ? (
            <img
              src={movie.Poster}
              alt={`Poster of ${movie.Title}`}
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
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-white">{movie?.Title}</h1>
            {movie && (
              <button
                type="button"
                onClick={() =>
                  onToggleFavorite({
                    imdbID: movie.imdbID,
                    Title: movie.Title,
                    Year: movie.Year,
                    Type: movie.Type,
                    Poster: movie.Poster,
                  })
                }
                aria-pressed={saved}
                aria-label={
                  saved
                    ? `Remove ${movie.Title} from favorites`
                    : `Add ${movie.Title} to favorites`
                }
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium text-white transition hover:border-amber-400 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
              >
                {saved ? "❤️ Saved" : "🤍 Save"}
              </button>
            )}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {movie?.Year && (
              <span
                className="rounded bg-slate-800 px-2 py-0.5 text-sm text-slate-300"
                title={movie.Year}
              >
                {releaseYear(movie.Year)}
              </span>
            )}
            {movie?.Rated !== "N/A" && (
              <span className="rounded border border-slate-700 px-2 py-0.5 text-sm text-slate-300">
                {movie?.Rated}
              </span>
            )}
            {formattedRuntime && (
              <span className="rounded bg-slate-800 px-2 py-0.5 text-sm text-slate-300">
                {formattedRuntime}
              </span>
            )}
            {movie?.imdbRating && <RatingBadge rating={movie.imdbRating} />}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {movie?.Genre !== "N/A" &&
              movie?.Genre.split(", ").map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-sky-500/10 px-3 py-1 text-xs text-sky-300"
                >
                  {g}
                </span>
              ))}
          </div>
          {movie?.Ratings?.length ? (
            <div className="mt-4">
              <h2 className="text-lg font-semibold text-white">Ratings</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {movie.Ratings.map((r) => (
                  <span
                    key={r.Source}
                    className="rounded bg-slate-800/70 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {shortSource(r.Source)}:{" "}
                    <span className="font-semibold text-white">{r.Value}</span>
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">{movie?.Plot}</p>
          {infoRows.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-white">Details</h2>
              <dl className="mt-3 max-w-3xl space-y-2 text-sm">
                {infoRows.map(([label, value]) => (
                  <div key={label} className="flex gap-3 border-b border-slate-800 pb-2">
                    <dt className="w-24 shrink-0 text-slate-400">{label}</dt>
                    <dd className="text-slate-300">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MovieDetailPage