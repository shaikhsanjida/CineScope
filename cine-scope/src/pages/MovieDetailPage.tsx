import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import RatingBadge from "../components/RatingBadge"
import { formatRuntime, releaseYear, shortSource } from "../lib/helpers"
import { getMovieById } from "../lib/omdb"
import type { MovieDetail, MovieSummary } from "../lib/omdb"

interface MovieDetailPageProps {
  isFavorite: (imdbID: string) => boolean
  onToggleFavorite: (movie: MovieSummary) => void
  favoritesCount: number
}

function MovieDetailPage({
  isFavorite,
  onToggleFavorite,
  favoritesCount,
}: MovieDetailPageProps) {
  const { imdbID } = useParams()
  const [movie, setMovie] = useState<MovieDetail | null>(null)
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [error, setError] = useState("")
  const [posterFailed, setPosterFailed] = useState(false)

  // Keep favoritesCount referenced so TypeScript doesn't flag an unused prop if noUnusedLocals is enabled
  void favoritesCount

  useEffect(() => {
    setPosterFailed(false)
    if (!imdbID) return
    let cancelled = false
    setStatus("loading")
    setError("")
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
              if (!imdbID) {
                setError("Missing movie ID")
                setStatus("error")
                return
              }
              setPosterFailed(false)
              setError("")
              setStatus("loading")
              getMovieById(imdbID)
                .then((data) => {
                  setMovie(data)
                  setStatus("success")
                })
                .catch((err: unknown) => {
                  setError(err instanceof Error ? err.message : "Could not load this movie")
                  setStatus("error")
                })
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

  const title = movie?.Title?.trim() || "movie"
  const showPoster = Boolean(movie?.Poster && movie.Poster !== "N/A" && !posterFailed)
  const favorited = movie ? isFavorite(movie.imdbID) : false
  const formattedRuntime = movie ? formatRuntime(movie.Runtime) : null

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <Link
          to="/"
          className="text-sm text-amber-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          Back to search
        </Link>

        <div className="mt-6 grid gap-8 md:grid-cols-[240px_1fr]">
          <div>
            {showPoster ? (
              <img
                src={movie?.Poster}
                alt={`Poster of ${title}`}
                onError={() => setPosterFailed(true)}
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
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-3xl font-bold text-white">{movie?.Title}</h1>
              {movie && (
                <button
                  type="button"
                  onClick={() => {
                    const summary: MovieSummary = {
                      imdbID: movie.imdbID,
                      Title: movie.Title,
                      Year: movie.Year,
                      Type: movie.Type,
                      Poster: movie.Poster,
                    }
                    onToggleFavorite(summary)
                  }}
                  aria-pressed={favorited}
                  aria-label={
                    favorited
                      ? `Remove ${movie.Title} from favorites`
                      : `Add ${movie.Title} to favorites`
                  }
                  className={`rounded-lg border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    favorited
                      ? "border-amber-400/60 bg-amber-400/15 text-amber-300 hover:bg-amber-400/25"
                      : "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500"
                  }`}
                >
                  {favorited ? "❤️ Saved" : "🤍 Save"}
                </button>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              {movie?.Year && movie.Year !== "N/A" && (
                <span
                  title={movie.Year}
                  className="rounded bg-slate-800 px-2 py-0.5 text-sm text-slate-300"
                >
                  {releaseYear(movie.Year)}
                </span>
              )}
              {movie?.Rated && movie.Rated !== "N/A" && (
                <span className="rounded border border-slate-700 px-2 py-0.5 text-sm text-slate-300">
                  {movie.Rated}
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
              {movie?.Genre &&
                movie.Genre !== "N/A" &&
                movie.Genre.split(", ").map((g) => (
                  <span key={g} className="rounded-full bg-sky-500/10 px-3 py-1 text-xs text-sky-300">
                    {g}
                  </span>
                ))}
            </div>

            {movie?.Ratings?.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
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
            ) : null}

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