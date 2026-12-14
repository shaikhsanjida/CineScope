import { NavLink } from "react-router"

function Navbar() {
  return (
    <div className="mx-auto max-w-5xl px-5 lg:px-0">
      <header className="flex items-center justify-between py-4">
        <NavLink to="/" className="text-lg font-bold text-amber-400">
          CineScope
        </NavLink>

        <nav className="flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-amber-400" : "text-slate-300 hover:text-white"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive ? "text-amber-400" : "text-slate-300 hover:text-white"
            }
          >
            Favorites
          </NavLink>
        </nav>

        <span className="rounded-full border border-slate-700 bg-slate-800/60 px-3.5 py-1 text-xs text-slate-300">
          Powered by OMDB
        </span>
      </header>
    </div>
  )
}

export default Navbar