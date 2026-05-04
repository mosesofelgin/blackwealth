export default function BusinessCard({ business }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/5 p-5">
      <p className="text-xs uppercase tracking-wide text-gold">{business.category}</p>
      <h3 className="mt-1 text-xl font-semibold">{business.name}</h3>
      <p className="mt-2 text-white/80">{business.location}</p>
      <p className="text-white/80">{business.phone}</p>
      <a href={business.website} className="mt-4 inline-block rounded-md bg-wealthGreen px-4 py-2 text-sm font-medium hover:bg-green-600">Visit Website</a>
    </article>
  )
}
