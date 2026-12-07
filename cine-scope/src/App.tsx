import { useState } from "react"
import { seedMovies } from "./data/seedMovies"
import type { MovieSummary } from "./data/seedMovies"
import { searchMovies } from "./lib/omdb"

import MovieCard from "./components/MovieCard.tsx"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import SearchBar from "./components/SearchBar"

function App() {
  const [query, setQuery] = useState("")
  const [movies, setMovies] = useState<MovieSummary[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function runSearch(q: string) {
    setLoading(true)
    setError("")
    try {
      const results = await searchMovies(q)
      setMovies(results)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Search failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
      <SearchBar value={query} onChange={setQuery} onSubmit={runSearch} />
      <div className="mx-auto max-w-5xl px-4">
        {!loading && !error && query.trim() !== "" && movies.length > 0 && (
          <p className="mt-2 text-sm text-slate-400">
            {movies.length} result{movies.length === 1 ? "" : "s"} for{" "}
            <span className="text-amber-400">{query}</span>
          </p>
        )}
      </div>
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-lg font-semibold text-white">Popular right now</h2>

        {loading && (
          <p className="mt-6 text-center text-slate-400">Searching...</p>
        )}

        {error && (
          <p className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-red-300">
            {error}
          </p>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        )}

        {!loading && !error && movies.length === 0 && query.trim() === "" && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {seedMovies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default App