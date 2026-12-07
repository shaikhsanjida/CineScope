   const API_BASE = "https://www.omdbapi.com/"

   export interface OmdbSearchResponse {
     Search?: { imdbID: string; Title: string; Year: string; Type: string; Poster: string }[]
     totalResults?: string
     Response: "True" | "False"
     Error?: string
   }

   export async function searchMovies(query: string): Promise<
     { imdbID: string; Title: string; Year: string; Type: string; Poster: string }[]
   > {
     const apiKey = import.meta.env.VITE_OMDB_API_KEY as string
     const url = `${API_BASE}?s=${encodeURIComponent(query)}&apikey=${apiKey}`
     const res = await fetch(url)
     if (!res.ok) {
       throw new Error(`OMDB request failed with status ${res.status}`)
     }
     const data: OmdbSearchResponse = await res.json()
     if (data.Response === "False") {
       throw new Error(data.Error ?? "OMDB returned an error")
     }
     return data.Search ?? []
   }