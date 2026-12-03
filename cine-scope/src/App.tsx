import { seedMovies } from "./data/seedMovies"
import MovieCard from "./components/MovieCard"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
       <section className="mx-auto max-w-5xl px-4 py-10">
           <h2 className="text-lg font-semibold text-white">Popular right now</h2>
           <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
             {seedMovies.map((m) => (
               <MovieCard key={m.imdbID} movie={m} />
             ))}
           </div>
         </section>
    </div>
  )
}

export default App