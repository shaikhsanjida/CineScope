interface SearchBarProps {
  value: string
  onChange: (next: string) => void
  onSubmit: (q: string) => void
}

export default function SearchBar({ value, onChange, onSubmit }: SearchBarProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit(value)
      }}
      className="flex gap-2"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search movies..."
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-slate-100 placeholder-slate-400 focus:border-amber-400 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-lg bg-amber-500 px-5 py-2 font-medium text-slate-950 hover:bg-amber-400"
      >
        Search
      </button>
    </form>
  )
}