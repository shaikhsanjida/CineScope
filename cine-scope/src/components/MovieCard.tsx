import { Link } from "react-router"
import type { MovieSummary } from "../lib/omdb"

function MovieCard({ movie }: { movie: MovieSummary }) {
  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="block overflow-hidden rounded-lg border border-slate-800 bg-slate-800/50 transition hover:border-amber-400/50"
    >
      {movie.Poster === "N/A" ? (
        <div className="flex h-72 w-full items-center justify-center bg-slate-700 text-4xl">
          <span role="img" aria-label="No poster available">🎬</span>
        </div>
      ) : (
        <img
          src={movie.Poster}
          alt={`Poster of ${movie.Title}`}
          className="h-72 w-full object-cover"
        />
      )}

      <div className="p-3">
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

          <span className="rounded bg-slate-700 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
            {movie.Type}
          </span>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard