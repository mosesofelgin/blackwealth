import { useMemo, useState } from 'react'
import { businesses, categories } from '../data/businesses'
import BusinessCard from '../components/BusinessCard'
import FilterBar from '../components/FilterBar'
import SectionHeader from '../components/SectionHeader'
import CTAButton from '../components/CTAButton'

export default function DirectoryPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [location, setLocation] = useState('All')

  const locations = useMemo(
    () => ['All', ...new Set(businesses.map((b) => b.location))],
    []
  )

  const filtered = useMemo(
    () =>
      businesses.filter((b) => {
        const s = [b.name, b.category, b.location]
          .join(' ')
          .toLowerCase()
          .includes(search.toLowerCase())
        const c = category === 'All' || b.category === category
        const l = location === 'All' || b.location === location
        return s && c && l
      }),
    [search, category, location]
  )

  function clearFilters() {
    setSearch('')
    setCategory('All')
    setLocation('All')
  }

  return (
    <div className="page-section">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Business Directory"
          title="Find Black-Owned Businesses"
          subtitle="Search and filter through our growing directory of Black-owned businesses across Chicago and surrounding communities."
        />

        <div className="mt-10">
          <FilterBar
            search={search}
            onSearch={setSearch}
            category={category}
            onCategory={setCategory}
            categoryOptions={categories}
            location={location}
            onLocation={setLocation}
            locationOptions={locations}
            resultCount={filtered.length}
            onClear={clearFilters}
          />
        </div>

        {filtered.length > 0 ? (
          <div
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={`${filtered.length} businesses found`}
          >
            {filtered.map((b) => (
              <BusinessCard key={b.id} business={b} />
            ))}
          </div>
        ) : (
          <div
            className="mt-16 flex flex-col items-center justify-center text-center"
            role="status"
            aria-live="polite"
          >
            <div className="text-5xl" aria-hidden="true">🔍</div>
            <h2 className="mt-4 text-xl font-semibold">No businesses found</h2>
            <p className="mt-2 max-w-sm text-sm text-white/55">
              No results match your current filters. Try adjusting your search or clearing the filters to browse all listings.
            </p>
            <button
              onClick={clearFilters}
              className="btn-primary mt-6"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* CTA to submit */}
        <div className="mt-16 card p-8 text-center">
          <h2 className="text-xl font-bold">Don't see your business?</h2>
          <p className="mt-2 text-sm text-white/60">
            Get listed in the directory and connect with customers who are actively looking to support Black-owned businesses.
          </p>
          <CTAButton to="/submit" variant="primary" className="mt-5">
            Submit Your Business
          </CTAButton>
        </div>
      </div>
    </div>
  )
}
