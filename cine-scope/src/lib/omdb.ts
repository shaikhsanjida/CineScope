import { useState, useEffect } from "react"
import { useDebounce } from "../hooks/useDebounce"

const API_BASE = "https://www.omdbapi.com/"

export interface MovieSummary {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

export interface SearchResult {
  movies: MovieSummary[]
  totalResults: number
}

export interface MovieRating {
  Source: string
  Value: string
}

export interface MovieDetail extends MovieSummary {
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  imdbRating: string
  Ratings?: MovieRating[]
}

export function buildSearchUrl(
  query: string,
  page: number,
  apiKey: string,
  type?: string,
  year?: string,
): string {
  const params = new URLSearchParams()
  params.set("s", query)
  params.set("page", String(page))
  if (type) params.set("type", type)
  if (year) params.set("y", year)
  params.set("apikey", apiKey)
  return `${API_BASE}?${params.toString()}`
}

export function buildDetailUrl(imdbID: string, apiKey: string): string {
  const params = new URLSearchParams()
  params.set("i", imdbID)
  params.set("plot", "full")
  params.set("apikey", apiKey)
  return `${API_BASE}?${params.toString()}`
}

export function omdbApiKey(): string {
  const key = import.meta.env.VITE_OMDB_API_KEY
  if (!key) {
    throw new Error(
      "Missing API key: create a .env file with VITE_OMDB_API_KEY (free key at https://www.omdbapi.com/apikey.aspx)"
    )
  }
  return key
}

export async function searchMovies(
  query: string,
  page = 1,
  type?: string,
  year?: string,
  signal?: AbortSignal,
): Promise<SearchResult> {
  const res = await fetch(buildSearchUrl(query, page, omdbApiKey(), type, year), {
    signal,
  })
  if (!res.ok) {
    throw new Error(`OMDB request failed with status ${res.status}`)
  }
  const data = await res.json()
  if (data.Response === "False") {
    throw new Error(data.Error ?? "OMDB returned an error")
  }
  return {
    movies: data.Search ?? [],
    totalResults: parseInt(data.totalResults ?? "0", 10),
  }
}

export async function getMovieById(imdbID: string, signal?: AbortSignal): Promise<MovieDetail> {
  const res = await fetch(buildDetailUrl(imdbID, omdbApiKey()), { signal })
  if (!res.ok) {
    throw new Error(`OMDB request failed with status ${res.status}`)
  }
  const data = await res.json()
  if (data.Response === "False") {
    throw new Error(data.Error ?? "OMDB returned an error")
  }
  return data as MovieDetail
}

export function useMovieSearch(
  rawQuery: string,
  delay = 400,
  page = 1,
  type?: string,
  year?: string,
) {
  const debouncedQuery = useDebounce(rawQuery.trim(), delay)
  const [results, setResults] = useState<MovieSummary[]>([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([])
      setTotalResults(0)
      setError(null)
      setLoading(false)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    searchMovies(debouncedQuery, page, type, year, controller.signal)
      .then((data) => {
        setResults(data.movies)
        setTotalResults(data.totalResults)
        setLoading(false)
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") {
          return
        }
        setResults([])
        setTotalResults(0)
        setError(err instanceof Error ? err.message : "Failed to fetch movies")
        setLoading(false)
      })

    return () => controller.abort()
  }, [debouncedQuery, delay, page, type, year])

  return { results, totalResults, loading, error, debouncedQuery }
}