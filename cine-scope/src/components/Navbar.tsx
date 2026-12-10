import { NavLink } from "react-router"

function Navbar() {
  return (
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
    </header>
  )
}

export default Navbar