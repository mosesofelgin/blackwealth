import { Link } from 'react-router-dom'
import BusinessCard from '../components/BusinessCard'
import { businesses, categories, resources } from '../data/businesses'

export default function HomePage() {
  const featured = businesses.filter((b) => b.featured)
  return (
    <div className="space-y-16 py-10">
      <section className="section-wrap rounded-2xl border border-gold/20 bg-gradient-to-br from-black to-deepRed/30 p-8">
        <p className="text-gold">Marketplace Magazine & Directory</p>
        <h1 className="mt-2 text-4xl font-black md:text-6xl">Build Black Wealth. Circulate the Dollar. Strengthen the Community.</h1>
        <p className="mt-4 max-w-3xl text-white/85">Discover Black-owned businesses, access wealth-building tools, and join a growing community movement inspired by legacy, ownership, and collective progress.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/directory" className="rounded-md bg-gold px-5 py-3 font-semibold text-black">Explore Directory</Link>
          <Link to="/submit" className="rounded-md border border-white/20 px-5 py-3">List Your Business</Link>
        </div>
      </section>

      <section className="section-wrap"><h2 className="text-3xl font-bold">Mission</h2><p className="mt-3 text-white/85">We exist to connect residents with Black-owned businesses, fuel local economics, and provide practical education that helps families and entrepreneurs grow lasting wealth.</p></section>

      <section className="section-wrap"><h2 className="mb-4 text-3xl font-bold">Featured Businesses</h2><div className="grid gap-4 md:grid-cols-3">{featured.map((b) => <BusinessCard key={b.id} business={b} />)}</div></section>

      <section className="section-wrap"><h2 className="mb-4 text-3xl font-bold">Directory Categories</h2><div className="flex flex-wrap gap-2">{categories.map((c) => <span key={c} className="rounded-full border border-gold/40 px-4 py-2 text-sm">{c}</span>)}</div></section>

      <section className="section-wrap"><h2 className="mb-4 text-3xl font-bold">Resource Highlights</h2><div className="grid gap-4 md:grid-cols-4">{resources.map((r)=> <div key={r} className="rounded-xl border border-white/10 bg-white/5 p-4">{r}</div>)}</div></section>

      <section className="section-wrap grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/5 p-6"><h3 className="text-2xl font-semibold">Newsletter Signup</h3><p className="mt-2 text-white/80">Get quarterly updates, new business spotlights, and wealth resources.</p><form className="mt-4 space-y-3"><input className="w-full rounded-md bg-black/40 p-3" placeholder="Email address"/><button className="rounded-md bg-gold px-4 py-2 font-semibold text-black">Subscribe</button></form></div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-6"><h3 className="text-2xl font-semibold">Community Invitation</h3><p className="mt-2 text-white/80">Join the next phase of local networking, collaboration opportunities, and events.</p><Link to="/community" className="mt-4 inline-block rounded-md bg-wealthGreen px-4 py-2">Join Waitlist</Link></div>
      </section>
    </div>
  )
}
