import { useEffect, useState } from "react"
import { seedMovies } from "./data/seedMovies"
import type { MovieSummary } from "./lib/omdb"
import { searchMovies } from "./lib/omdb"

import MovieCard from "./components/MovieCard.tsx"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import SearchBar from "./components/SearchBar"

type Status = "idle" | "loading" | "success" | "error"

function App() {
  const [query, setQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [movies, setMovies] = useState<MovieSummary[]>([])
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300)
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    if (debouncedQuery.trim() === "") {
      setMovies([])
      setTotal(0)
      setStatus("idle")
      return
    }

    let cancelled = false
    setStatus("loading")
    setError("")

    searchMovies(debouncedQuery)
      .then((result) => {
        if (cancelled) return // an older answer arrived late - ignore it
        setMovies(result.movies)
        setTotal(result.totalResults)
        setStatus("success")
      })
      .catch((err: unknown) => {
        if (cancelled) return
        if (err instanceof Error && err.message === "Movie not found!") {
          setMovies([])
          setTotal(0)
          setStatus("success") // a valid answer: zero movies
          return
        }
        setTotal(0)
        setError(err instanceof Error ? err.message : "Search failed")
        setStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [debouncedQuery])

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
      <SearchBar value={query} onChange={setQuery} onSubmit={setQuery} />
      <div className="mx-auto max-w-5xl px-4">
        {status === "success" && debouncedQuery.trim() !== "" && movies.length > 0 && (
          <p className="mt-2 text-sm text-slate-400">
            About {total} result{total === 1 ? "" : "s"} for{" "}
            <span className="text-amber-400">{debouncedQuery}</span>
          </p>
        )}
      </div>
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-lg font-semibold text-white">Popular right now</h2>

        {status === "loading" && (
          <p className="mt-6 text-center text-slate-400">Searching...</p>
        )}

        {status === "error" && (
          <p className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-red-300">
            {error}
          </p>
        )}

        {status === "idle" && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {seedMovies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        )}

        {status === "success" && movies.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        )}

        {status === "success" && movies.length === 0 && (
          <p className="mt-6 text-center text-slate-400">
            No movies found for &ldquo;{debouncedQuery}&rdquo;.
          </p>
        )}
      </section>
    </div>
  )
}

export default App