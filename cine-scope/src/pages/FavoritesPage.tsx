import { Link } from "react-router"
import type { MovieSummary } from "../lib/omdb"
import MovieCard from "../components/MovieCard"

interface FavoritesPageProps {
  favorites: MovieSummary[]
  onRemove: (movie: MovieSummary) => void
}

function FavoritesPage({ favorites, onRemove }: FavoritesPageProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <Link
          to="/"
          className="text-sm text-amber-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          Back to search
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-white">Your favorites</h1>

        {favorites.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-slate-700 py-16 text-center">
            <p className="text-4xl" aria-hidden="true">
              🤍
            </p>
            <p className="mt-3 font-semibold text-white">No favorites yet</p>
            <p className="mt-1 text-sm text-slate-400">Search a movie and tap the heart.</p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {favorites.map((m) => (
              <MovieCard key={m.imdbID} movie={m} isFavorite onToggleFavorite={onRemove} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default FavoritesPage