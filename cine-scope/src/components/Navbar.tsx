import { NavLink } from "react-router"

interface NavbarProps {
  favoritesCount: number
}

function Navbar({ favoritesCount }: NavbarProps) {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 lg:px-0">
      <header className="flex w-full flex-wrap items-center justify-between gap-2 py-4">
        <NavLink to="/" className="shrink-0 text-lg font-bold text-amber-400">
          CineScope
        </NavLink>

        <nav className="flex flex-wrap items-center gap-4 sm:gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "whitespace-nowrap text-amber-400"
                : "whitespace-nowrap text-slate-300 hover:text-white"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? "whitespace-nowrap text-amber-400"
                : "whitespace-nowrap text-slate-300 hover:text-white"
            }
          >
            Favorites{favoritesCount > 0 && ` (${favoritesCount})`}
          </NavLink>
        </nav>

        <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-700 bg-slate-800/60 px-3.5 py-1 text-xs text-slate-300">
          powered by OMDB
        </span>
      </header>
    </div>
  )
}

export default Navbar