function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-lg border border-slate-800 bg-slate-800/50">
      <div className="h-72 w-full bg-slate-700" />
      <div className="space-y-2 p-3">
        <div className="h-4 w-3/4 rounded bg-slate-700" />
        <div className="h-3 w-1/3 rounded bg-slate-700" />
      </div>
    </div>
  )
}

export default SkeletonCard