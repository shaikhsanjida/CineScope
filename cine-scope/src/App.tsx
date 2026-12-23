import { Routes, Route } from "react-router"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import FavoritesPage from "./pages/FavoritesPage"
import MovieDetailPage from "./pages/MovieDetailPage"
import NotFoundPage from "./pages/NotFoundPage"
import { useLocalStorage } from "./hooks/useLocalStorage"
import type { MovieSummary } from "./lib/omdb"

function App() {
  const [favorites, setFavorites] = useLocalStorage<MovieSummary[]>("cinescope:favorites", [])

  function isFavorite(imdbID: string): boolean {
    return favorites.some((f) => f.imdbID === imdbID)
  }

  function toggleFavorite(movie: MovieSummary): void {
    setFavorites(
      isFavorite(movie.imdbID)
        ? favorites.filter((f) => f.imdbID !== movie.imdbID)
        : [...favorites, movie],
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-900 text-white">
      <Navbar favoritesCount={favorites.length} />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/movie/:imdbID"
            element={<MovieDetailPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/favorites"
            element={<FavoritesPage favorites={favorites} onRemove={toggleFavorite} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        CineScope - a learning project powered by the OMDB API. Data courtesy of OMDb.
        <a
          className="ml-1 underline hover:text-slate-200"
          href="https://www.omdbapi.com/"
          target="_blank"
          rel="noreferrer"
        >
          omdbapi.com
        </a>
      </footer>
    </div>
  )
}

export default App