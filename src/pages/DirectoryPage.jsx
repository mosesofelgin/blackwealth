import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { businesses, categories } from '../data/businesses'

export default function DirectoryPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [location, setLocation] = useState('All')
  const locations = ['All', ...new Set(businesses.map((b) => b.location))]

  const filtered = useMemo(() => businesses.filter((b) => {
    const s = [b.name, b.category, b.location].join(' ').toLowerCase().includes(search.toLowerCase())
    const c = category === 'All' || b.category === category
    const l = location === 'All' || b.location === location
    return s && c && l
  }), [search, category, location])

  return <section className="section-wrap py-10"><h1 className="text-4xl font-bold">Business Directory</h1>
  <div className="mt-6 grid gap-3 md:grid-cols-3"><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search businesses" className="rounded-md bg-white/10 p-3"/><select value={category} onChange={(e)=>setCategory(e.target.value)} className="rounded-md bg-white/10 p-3"><option>All</option>{categories.map((c)=><option key={c}>{c}</option>)}</select><select value={location} onChange={(e)=>setLocation(e.target.value)} className="rounded-md bg-white/10 p-3">{locations.map((loc)=><option key={loc}>{loc}</option>)}</select></div>
  <div className="mt-6 grid gap-4 md:grid-cols-2">{filtered.map((b)=><article key={b.id} className="rounded-xl border border-white/10 bg-white/5 p-5"><h3 className="text-xl font-semibold">{b.name}</h3><p className="text-gold">{b.category}</p><p>{b.location}</p><p>{b.phone}</p><a href={b.website} className="mr-2 text-wealthGreen">Website</a><Link to={`/business/${b.id}`} className="text-gold">View Profile</Link></article>)}</div>
  </section>
}
