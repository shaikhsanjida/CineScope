import { useEffect, useMemo, useState } from "react"
import debounce from "lodash.debounce"
import { seedMovies } from "../data/seedMovies"
import type { MovieSummary } from "../lib/omdb"
import { searchMovies } from "../lib/omdb"

import MovieCard from "../components/MovieCard.tsx"
import SkeletonCard from "../components/SkeletonCard.tsx"
import Hero from "../components/Hero"
import SearchBar from "../components/SearchBar"

type Status = "idle" | "loading" | "success" | "error"

interface HomePageProps {
  isFavorite: (imdbID: string) => boolean
  onToggleFavorite: (movie: MovieSummary) => void
}

export default function HomePage({ isFavorite, onToggleFavorite }: HomePageProps) {
  const [query, setQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [movies, setMovies] = useState<MovieSummary[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState<Status>("idle")
  const [typeFilter, setTypeFilter] = useState("")
  const [yearInput, setYearInput] = useState("")
  const [error, setError] = useState("")
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  const debouncedSetQuery = useMemo(
    () =>
      debounce((nextValue: string) => {
        setDebouncedQuery(nextValue)
      }, 500),
    []
  )

  useEffect(() => {
    debouncedSetQuery(query)
  }, [query, debouncedSetQuery])

  useEffect(() => {
    return () => {
      debouncedSetQuery.cancel()
    }
  }, [debouncedSetQuery])

  useEffect(() => {
    setPage(1)

    if (debouncedQuery.trim() === "") {
      setMovies([])
      setPage(1)
      setTotal(0)
      setStatus("idle")
      return
    }

    let cancelled = false
    setStatus("loading")
    setError("")

    searchMovies(debouncedQuery, 1, typeFilter, yearInput)
      .then((result) => {
        if (cancelled) return
        setMovies(result.movies)
        setTotal(result.totalResults)
        setStatus("success")
      })
      .catch((err: unknown) => {
        if (cancelled) return
        if (err instanceof Error && err.message === "Movie not found!") {
          setMovies([])
          setTotal(0)
          setStatus("success")
          return
        }
        setTotal(0)
        setError(err instanceof Error ? err.message : "Search failed")
        setStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [debouncedQuery, typeFilter, yearInput])

  async function loadMore() {
    if (isLoadingMore) return
    const nextPage = page + 1
    setPage(nextPage)
    setIsLoadingMore(true)
    try {
      const result = await searchMovies(debouncedQuery, nextPage, typeFilter, yearInput)
      setMovies([...movies, ...result.movies])
      setStatus("success")
    } catch (err: unknown) {
      if (
        err instanceof Error &&
        err.message.toLowerCase().includes("too many results")
      ) {
        setStatus("success")
        return
      }
      setError(err instanceof Error ? err.message : "Could not load more")
      setStatus("error")
    } finally {
      setIsLoadingMore(false)
    }
  }

  const hasMore = movies.length < total

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-5xl mx-auto px-5 lg:px-0">
        <h1 className="sr-only">CineScope - movie search</h1>
        <Hero />
        <SearchBar value={query} onChange={setQuery} onSubmit={setQuery} />
        <div className="mx-auto max-w-5xl px-4">
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {[
              ["", "All"],
              ["movie", "Movies"],
              ["series", "Series"],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setTypeFilter(value)}
                aria-pressed={typeFilter === value}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  typeFilter === value
                    ? "bg-amber-400 text-slate-900"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {label}
              </button>
            ))}
            <input
              type="date"
              value={yearInput ? `${yearInput}-01-01` : ""}
              onChange={(e) =>
                setYearInput(e.target.value ? e.target.value.slice(0, 4) : "")
              }
              aria-label="Filter by year"
              className="rounded-full border border-slate-700 bg-slate-800 px-4 py-1.5 text-sm text-white outline-none focus:border-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            />
          </div>
          {status === "success" && debouncedQuery.trim() !== "" && movies.length > 0 && (
            <p className="mt-2 text-sm text-slate-400">
              About {total} result{total === 1 ? "" : "s"} for{" "}
              <span className="text-amber-400">{debouncedQuery}</span>
            </p>
          )}
        </div>
        <section className="mx-auto max-w-5xl px-4 py-10">
          {status === "idle" && (
            <>
              <h2 className="text-lg font-semibold text-white">Popular right now</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {seedMovies.map((m) => (
                  <MovieCard
                    key={m.imdbID}
                    movie={m}
                    isFavorite={isFavorite(m.imdbID)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </>
          )}

          {status === "loading" && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {Array.from({ length: 10 }).map((_, i) => (
                <SkeletonCard key={`search-skeleton-${i}`} />
              ))}
            </div>
          )}

          {status === "error" && (
            <p className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-red-300">
              {error}
            </p>
          )}

          {status === "success" && movies.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {movies.map((m) => (
                <MovieCard
                  key={m.imdbID}
                  movie={m}
                  isFavorite={isFavorite(m.imdbID)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          )}

          {isLoadingMore && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <SkeletonCard key={`more-skeleton-${i}`} />
              ))}
            </div>
          )}

          {status === "success" && movies.length === 0 && (
            <p className="mt-6 text-center text-slate-400">
              No movies found for &ldquo;{debouncedQuery}&rdquo;.
            </p>
          )}

          {status === "success" && hasMore && (
            <div className="mt-8 text-center">
              <button
                onClick={loadMore}
                className="rounded-lg bg-amber-400 px-6 py-2.5 font-semibold text-slate-900 hover:bg-amber-300 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                disabled={isLoadingMore}
              >
                {isLoadingMore ? "Loading..." : "Load More"}
              </button>
              <p className="mt-2 text-xs text-slate-500">
                Showing {movies.length} of about {total} results
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}