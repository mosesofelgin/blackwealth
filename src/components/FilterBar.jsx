/**
 * FilterBar — search + select filters with result count and clear button.
 */
export default function FilterBar({
  search, onSearch,
  category, onCategory, categoryOptions,
  location, onLocation, locationOptions,
  resultCount,
  onClear,
}) {
  const hasFilters = search || category !== 'All' || location !== 'All'

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="relative">
          <label htmlFor="dir-search" className="sr-only">Search businesses</label>
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white/40" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </span>
          <input
            id="dir-search"
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search businesses…"
            className="form-input pl-9"
            aria-label="Search businesses"
          />
        </div>

        <div>
          <label htmlFor="dir-category" className="sr-only">Filter by category</label>
          <select
            id="dir-category"
            value={category}
            onChange={(e) => onCategory(e.target.value)}
            className="form-input"
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {categoryOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dir-location" className="sr-only">Filter by location</label>
          <select
            id="dir-location"
            value={location}
            onChange={(e) => onLocation(e.target.value)}
            className="form-input"
            aria-label="Filter by location"
          >
            {locationOptions.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-white/50">
          <span className="font-semibold text-white">{resultCount}</span>{' '}
          {resultCount === 1 ? 'business' : 'businesses'} found
        </p>
        {hasFilters && (
          <button
            onClick={onClear}
            className="text-xs font-medium text-gold underline-offset-2 hover:underline"
            aria-label="Clear all filters"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
