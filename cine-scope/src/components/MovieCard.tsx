import { useEffect, useState } from "react"
import { Link } from "react-router"
import type { MovieSummary } from "../lib/omdb"

interface MovieCardProps {
  movie: MovieSummary
  isFavorite: boolean
  onToggleFavorite: (movie: MovieSummary) => void
}

function MovieCard({ movie, isFavorite, onToggleFavorite }: MovieCardProps) {
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setImgFailed(false)
  }, [movie.imdbID, movie.Poster])

  const title = movie.Title?.trim() || "movie"
  const showFallback = !movie.Poster || movie.Poster === "N/A" || imgFailed

  return (
    <div className="group relative overflow-hidden rounded-lg border border-slate-800 bg-slate-800/50 transition hover:border-amber-400/50">
      <Link
        to={`/movie/${movie.imdbID}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        {showFallback ? (
          <div className="flex h-72 w-full items-center justify-center bg-slate-700 text-4xl">
            <span role="img" aria-label="No poster available">
              🎬
            </span>
          </div>
        ) : (
          <img
            src={movie.Poster}
            alt={`Poster of ${title}`}
            onError={() => setImgFailed(true)}
            className="h-72 w-full object-cover"
          />
        )}
      </Link>

      <button
        type="button"
        onClick={() => onToggleFavorite(movie)}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Remove ${movie.Title} from favorites`
            : `Add ${movie.Title} to favorites`
        }
        className="absolute right-2 top-2 rounded-full bg-slate-900/70 p-2 text-lg leading-none transition hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <Link
        to={`/movie/${movie.imdbID}`}
        className="block p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <h3 className="truncate text-sm font-semibold text-white" title={movie.Title}>
          {movie.Title}
        </h3>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-xs text-slate-400">{movie.Year}</span>
          <span
            className={`rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wide ${
              movie.Type === "series"
                ? "bg-sky-500/20 text-sky-300"
                : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {movie.Type}
          </span>
        </div>
      </Link>
    </div>
  )
}

export default MovieCard