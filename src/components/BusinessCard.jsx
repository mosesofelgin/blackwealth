import { Link } from 'react-router-dom'
import Badge from './Badge'
import CTAButton from './CTAButton'

export default function BusinessCard({ business }) {
  return (
    <article className="card-hover flex flex-col p-5" aria-label={`${business.name} — ${business.category}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <Badge color="gold">{business.category}</Badge>
          <h3 className="mt-2 text-lg font-semibold leading-snug">{business.name}</h3>
        </div>
        {business.featured && (
          <span className="shrink-0 rounded-full bg-deepRed/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-300 border border-deepRed/40">
            Featured
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1 text-sm text-white/60">
        <p className="flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {business.location}
        </p>
        <p className="flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {business.phone}
        </p>
      </div>

      <div className="mt-auto flex items-center gap-3 pt-4">
        <CTAButton href={business.website} variant="green" className="flex-1 text-xs px-3 py-2">
          Visit Website
        </CTAButton>
        <Link
          to={`/business/${business.id}`}
          className="btn-secondary flex-1 text-xs px-3 py-2 text-center"
        >
          View Profile
        </Link>
      </div>
    </article>
  )
}
