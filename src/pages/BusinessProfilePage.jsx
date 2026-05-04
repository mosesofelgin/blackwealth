import { useParams } from 'react-router-dom'
import { businesses } from '../data/businesses'

export default function BusinessProfilePage() {
  const { id } = useParams()
  const business = businesses.find((b) => b.id === Number(id))
  if (!business) return <div className="section-wrap py-10">Business not found.</div>
  return <section className="section-wrap py-10"><h1 className="text-4xl font-bold">{business.name}</h1><p className="mt-2 text-gold">{business.category}</p><p className="mt-4">Location: {business.location}</p><p>Phone: {business.phone}</p><a href={business.website} className="mt-4 inline-block rounded-md bg-wealthGreen px-4 py-2">Visit Website</a></section>
}
