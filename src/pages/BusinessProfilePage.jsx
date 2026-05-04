import { Link, useParams } from 'react-router-dom'
import { businesses } from '../data/businesses'
import Badge from '../components/Badge'
import CTAButton from '../components/CTAButton'
import BusinessCard from '../components/BusinessCard'

const placeholderDescriptions = {
  Restaurants: 'A beloved community staple serving soul food classics with a modern twist. Known for warm hospitality, locally sourced ingredients, and a dining experience that feels like home.',
  Realtors: 'Dedicated to helping families build generational wealth through homeownership. Specializing in first-time buyers, investment properties, and community-centered real estate guidance.',
  'Barber Shops': 'More than a cut — a community hub. Providing precision grooming services in a welcoming environment where conversations flow as freely as the creativity.',
  Printing: 'Full-service print and design shop delivering high-quality materials for businesses, events, and organizations. From business cards to banners, excellence in every print.',
  'Website Designers': 'Crafting digital experiences that elevate Black-owned brands. Specializing in modern, mobile-first websites built to convert visitors into loyal customers.',
  Banks: 'Community-focused financial services dedicated to closing the wealth gap. Offering credit counseling, business loans, and financial literacy programs.',
  'Lawn Care': 'Professional landscaping and lawn maintenance services that keep your property looking its best year-round. Reliable, affordable, and community-trusted.',
  'Beauty Salons': 'A luxury salon experience celebrating natural beauty in all its forms. Specializing in protective styles, natural hair care, and transformative treatments.',
}

export default function BusinessProfilePage() {
  const { id } = useParams()
  const business = businesses.find((b) => b.id === Number(id))

  if (!business) {
    return (
      <div className="page-section">
        <div className="section-wrap text-center">
          <div className="text-5xl" aria-hidden="true">🏢</div>
          <h1 className="mt-4 text-2xl font-bold">Business Not Found</h1>
          <p className="mt-2 text-white/55">This listing may have been removed or the URL is incorrect.</p>
          <CTAButton to="/directory" variant="primary" className="mt-6">
            Back to Directory
          </CTAButton>
        </div>
      </div>
    )
  }

  const related = businesses
    .filter((b) => b.id !== business.id && b.category === business.category)
    .slice(0, 3)

  const fallbackRelated = businesses
    .filter((b) => b.id !== business.id)
    .slice(0, 3)

  const relatedList = related.length > 0 ? related : fallbackRelated
  const description = placeholderDescriptions[business.category] ??
    'A trusted Black-owned business serving the community with excellence, integrity, and a commitment to building generational wealth.'

  return (
    <div className="page-section">
      <div className="section-wrap">
        {/* Back link */}
        <Link
          to="/directory"
          className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors mb-8"
          aria-label="Back to Business Directory"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Directory
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-start gap-3">
              <Badge color="gold">{business.category}</Badge>
              {business.featured && <Badge color="red">Featured</Badge>}
            </div>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{business.name}</h1>

            <p className="mt-4 text-base text-white/65 leading-relaxed max-w-2xl">
              {description}
            </p>

            {/* Contact details */}
            <div className="mt-8 card p-6 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-white/40">
                Contact &amp; Location
              </h2>
              <dl className="space-y-3">
                <div className="flex items-center gap-3">
                  <dt className="sr-only">Location</dt>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <dd className="text-sm text-white/70">{business.location}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="sr-only">Phone</dt>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <dd>
                    <a href={`tel:${business.phone}`} className="text-sm text-white/70 hover:text-white transition-colors">
                      {business.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="sr-only">Website</dt>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <dd>
                    <a
                      href={business.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-wealthGreenLight hover:underline"
                    >
                      {business.website.replace('https://', '')}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href={business.website} variant="green">
                Visit Website
              </CTAButton>
              <CTAButton to="/directory" variant="secondary">
                Back to Directory
              </CTAButton>
            </div>
          </div>

          {/* Sidebar */}
          <aside aria-label="Business category information">
            <div className="card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">
                Category
              </h2>
              <Badge color="gold">{business.category}</Badge>
              <p className="mt-4 text-sm text-white/55">
                Browse more businesses in this category.
              </p>
              <Link
                to={`/directory?category=${encodeURIComponent(business.category)}`}
                className="mt-4 inline-flex text-sm font-medium text-gold hover:underline"
              >
                View all {business.category} →
              </Link>
            </div>
          </aside>
        </div>

        {/* Related businesses */}
        {relatedList.length > 0 && (
          <section className="mt-16" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-xl font-bold mb-6">
              {related.length > 0 ? `More ${business.category}` : 'You May Also Like'}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedList.map((b) => (
                <BusinessCard key={b.id} business={b} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
