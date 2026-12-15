import { Link } from "react-router"

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-24 text-center">
      <p className="text-6xl" role="img" aria-label="Missing reel">🎞️</p>
      <h1 className="mt-4 text-3xl font-bold text-white">This reel is missing</h1>
      <p className="mt-2 text-slate-400">
        The page you are looking for is not in our archive.
      </p>
      <Link
  to="/"
  className="mt-6 inline-block rounded-lg bg-amber-400 px-6 py-2.5 font-semibold text-slate-900 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
>
  Back to search
</Link>
    </div>
  )
}

export default NotFoundPage