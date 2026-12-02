function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-slate-800 bg-slate-900/95">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <span className="text-xl font-bold text-amber-400">CineScope</span>
        <div className="flex gap-4">
          <a className="text-slate-300 hover:text-white" href="/">Home</a>
          <a className="text-slate-300 hover:text-white" href="/favorites">Favorites</a>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-slate-700 px-2 py-0.5 text-xs text-slate-400">
            powered by OMDB
          </span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar