import { Link } from "react-router"
import type { MovieSummary } from "../lib/omdb"
import MovieCard from "../components/MovieCard"

interface FavoritesPageProps {
  favorites: MovieSummary[]
  onRemove: (movie: MovieSummary) => void
}

function FavoritesPage({ favorites, onRemove }: FavoritesPageProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold text-white">Your favorites</h1>
      <Link
        to="/"
        className="mt-3 inline-block rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
      >
        Back to Search
      </Link>
      {favorites.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed border-slate-700 py-16 text-center">
          <p className="text-4xl" aria-hidden="true">🤍</p>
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
  )
}

export default FavoritesPage