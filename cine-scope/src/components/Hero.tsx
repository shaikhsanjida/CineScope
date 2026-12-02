function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-white sm:text-5xl">
          Every movie, one search away
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-400">
          CineScope searches the OMDB database: millions of movies and series
          with ratings, plots and posters.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <span className="rounded-full bg-amber-400/10 px-3 py-1 text-sm text-amber-400">
            Movies
          </span>
          <span className="rounded-full bg-sky-400/10 px-3 py-1 text-sm text-sky-400">
            Series
          </span>
          <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-400">
            Episodes
          </span>
        </div>
      </div>
    </section>
  )
}

export default Hero