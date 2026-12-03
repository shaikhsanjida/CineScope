   interface SearchBarProps {
     value: string
     onChange: (next: string) => void
   }

   function SearchBar({ value, onChange }: SearchBarProps) {
     return (
       <form
        className="mx-auto mt-8 flex max-w-xl"
        onSubmit={(e) => {
          e.preventDefault()
          console.log("searching for", value)
  }}
>
         <input
           type="text"
           value={value}
           onChange={(e) => onChange(e.target.value)}
           placeholder="Search movies, series, episodes..."
           aria-label="Search movies"
           className="w-full rounded-l-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-white placeholder-slate-500 outline-none focus:border-amber-400"
         />
         <button
           type="submit"
           className="rounded-r-lg bg-amber-400 px-5 py-2.5 font-semibold text-slate-900 hover:bg-amber-300"
         >
           Search
         </button>
       </form>
     )
   }

   export default SearchBar