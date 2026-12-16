import { Routes, Route } from "react-router"
import { useLocalStorage } from "./hooks/useLocalStorage"
import type { MovieSummary } from "./lib/omdb"
import HomePage from "./pages/HomePage"
import MovieDetailPage from "./pages/MovieDetailPage"
import FavoritesPage from "./pages/FavoritesPage"
import NotFoundPage from "./pages/NotFoundPage"

function App() {
  const [favorites, setFavorites] = useLocalStorage<MovieSummary[]>(
    "cinescope:favorites",
    [],
  )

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
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            favoritesCount={favorites.length}
          />
        }
      />
      <Route
        path="/movie/:imdbID"
        element={
          <MovieDetailPage
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            favoritesCount={favorites.length}
          />
        }
      />
      <Route
        path="/favorites"
        element={
          <FavoritesPage
            favorites={favorites}
            onRemove={toggleFavorite}
          />
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App