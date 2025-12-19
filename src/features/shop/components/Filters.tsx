import { useId } from 'react'

export function Filters({
  search,
  category,
  categories,
  onSearchChange,
  onCategoryChange,
}: {
  search: string
  category: string | 'All'
  categories: string[]
  onSearchChange: (v: string) => void
  onCategoryChange: (v: string | 'All') => void
}) {
  const searchId = useId()
  const catId = useId()

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor={searchId} className="block text-sm font-medium text-slate-700 dark:text-slate-300">Search</label>
        <input
          id={searchId}
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name…"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-400 placeholder:text-slate-400 shadow-sm focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>
      <div className="w-full sm:w-60">
        <label htmlFor={catId} className="block text-sm font-medium text-slate-700 dark:text-slate-300">Category</label>
        <select
          id={catId}
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as 'All' | string)}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-400 shadow-sm focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="All">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default Filters
