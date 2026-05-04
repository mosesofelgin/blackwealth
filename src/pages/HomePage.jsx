import { useState } from 'react'
import { Link } from 'react-router-dom'
import { businesses, categories, resources } from '../data/businesses'
import BusinessCard from '../components/BusinessCard'
import SectionHeader from '../components/SectionHeader'
import CTAButton from '../components/CTAButton'

const resourceIcons = {
  'Black Wall Street': '🏛️',
  'Recycling Our Dollars': '♻️',
  'Multiple Streams of Income': '📈',
  'Best Businesses to Start': '🚀',
  'Credit Building': '💳',
  'Business Formation': '📋',
  'AI Tools for Entrepreneurs': '🤖',
  'Investing Basics': '💰',
}

const stats = [
  { value: '17+', label: 'Business Categories' },
  { value: '100+', label: 'Businesses Listed' },
  { value: '8', label: 'Wealth Resources' },
  { value: '3+', label: 'Cities Covered' },
]

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [emailError, setEmailError] = useState('')

  const featured = businesses.filter((b) => b.featured)

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email) {
      setEmailError('Please enter your email address.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setEmailError('')
    setSubscribed(true)
  }

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden bg-richBlack"
        aria-labelledby="hero-heading"
      >
        {/* Background gradient accent */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(212,175,55,0.12) 0%, transparent 70%)',
          }}
        />
        <div className="section-wrap relative py-24 sm:py-32 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold">
            The Marketplace Magazine &amp; Directory
          </p>
          <h1
            id="hero-heading"
            className="mx-auto max-w-4xl text-4xl font-bold leading-tight sm:text-6xl"
          >
            Build Black Wealth.{' '}
            <span className="text-gold">Circulate the Dollar.</span>{' '}
            Strengthen the Community.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60 leading-relaxed">
            Discover, support, and connect with Black-owned businesses across Chicago and beyond.
            Every dollar circulated is a brick in the foundation of generational wealth.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CTAButton to="/directory" variant="primary" className="px-8 py-3 text-base">
              Browse the Directory
            </CTAButton>
            <CTAButton to="/submit" variant="secondary" className="px-8 py-3 text-base">
              List Your Business
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="border-y border-white/8 bg-surface" aria-label="Directory statistics">
        <div className="section-wrap py-8">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <dt className="text-3xl font-bold text-gold">{value}</dt>
                <dd className="mt-1 text-sm text-white/50">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="page-section" aria-labelledby="mission-heading">
        <div className="section-wrap">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader
              eyebrow="Our Mission"
              title="Rooted in Legacy. Built for Tomorrow."
              subtitle="Inspired by the spirit of Black Wall Street, we are building a modern economic ecosystem that celebrates Black enterprise, recirculates dollars within the community, and creates practical pathways to long-term prosperity."
              center
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: '🏦', title: 'Economic Power', desc: 'Support businesses that reinvest in the community.' },
                { icon: '🤝', title: 'Community First', desc: 'Networking, collaboration, and shared resources.' },
                { icon: '📚', title: 'Education & Growth', desc: 'Wealth-building knowledge for every stage.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="card p-5 text-center">
                  <div className="text-3xl" aria-hidden="true">{icon}</div>
                  <h3 className="mt-3 font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-white/55">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Businesses ── */}
      <section className="page-section bg-surface" aria-labelledby="featured-heading">
        <div className="section-wrap">
          <div className="flex items-end justify-between">
            <SectionHeader
              eyebrow="Featured Businesses"
              title="Spotlight on Excellence"
              subtitle="Hand-picked businesses making an impact in their communities."
            />
            <Link
              to="/directory"
              className="hidden shrink-0 text-sm font-medium text-gold hover:underline sm:block"
              aria-label="View all businesses in the directory"
            >
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((b) => (
              <BusinessCard key={b.id} business={b} />
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <CTAButton to="/directory" variant="secondary">
              View All Businesses
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="page-section" aria-labelledby="categories-heading">
        <div className="section-wrap">
          <SectionHeader
            eyebrow="Browse by Category"
            title="Find What You Need"
            subtitle="From restaurants to realtors, find trusted Black-owned businesses in every industry."
          />
          <div className="mt-8 flex flex-wrap gap-2.5" role="list" aria-label="Business categories">
            {categories.map((c) => (
              <Link
                key={c}
                to={`/directory?category=${encodeURIComponent(c)}`}
                role="listitem"
                className="rounded-full border border-white/15 bg-surfaceHigh px-4 py-2 text-sm text-white/70 transition-all hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Resources ── */}
      <section className="page-section bg-surface" aria-labelledby="resources-heading">
        <div className="section-wrap">
          <div className="flex items-end justify-between">
            <SectionHeader
              eyebrow="Wealth Resources"
              title="Knowledge Is Power"
              subtitle="Curated content to help you build, grow, and protect your wealth."
            />
            <Link
              to="/resources"
              className="hidden shrink-0 text-sm font-medium text-gold hover:underline sm:block"
              aria-label="View all wealth resources"
            >
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((r) => (
              <Link
                key={r}
                to="/resources"
                className="card-hover flex flex-col gap-3 p-5"
                aria-label={`Resource: ${r}`}
              >
                <span className="text-2xl" aria-hidden="true">{resourceIcons[r] ?? '📖'}</span>
                <h3 className="font-semibold leading-snug">{r}</h3>
                <p className="text-xs text-white/50">Curated educational content →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter + Community ── */}
      <section className="page-section" aria-label="Newsletter and community signup">
        <div className="section-wrap grid gap-6 md:grid-cols-2">
          {/* Newsletter */}
          <div className="card p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Stay Informed</p>
            <h2 className="mt-2 text-2xl font-bold">Newsletter Signup</h2>
            <p className="mt-2 text-sm text-white/60">
              Get quarterly updates, new business spotlights, and wealth-building resources delivered to your inbox.
            </p>
            {subscribed ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-lg border border-wealthGreen/40 bg-wealthGreen/10 px-4 py-3 text-sm text-wealthGreenLight"
              >
                ✓ You're subscribed! Welcome to the community.
              </div>
            ) : (
              <form className="mt-6 space-y-3" onSubmit={handleSubscribe} noValidate>
                <div>
                  <label htmlFor="newsletter-email" className="form-label">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setEmailError('') }}
                    placeholder="you@example.com"
                    className={`form-input ${emailError ? 'border-red-500/60' : ''}`}
                    aria-required="true"
                    aria-describedby={emailError ? 'newsletter-error' : undefined}
                  />
                  {emailError && (
                    <p id="newsletter-error" role="alert" className="mt-1 text-xs text-red-400">{emailError}</p>
                  )}
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  Subscribe
                </button>
              </form>
            )}
          </div>

          {/* Community */}
          <div className="card p-8 flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-widest text-wealthGreenLight">Community</p>
            <h2 className="mt-2 text-2xl font-bold">Join the Movement</h2>
            <p className="mt-2 text-sm text-white/60 flex-1">
              Phase one starts with signup. Future features include member profiles, local networking, a jobs board, events, and collaboration posts.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {['Member profiles', 'Local networking events', 'Jobs board', 'Collaboration posts'].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-wealthGreen" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <CTAButton to="/community" variant="green" className="mt-6 w-full justify-center">
              Join the Waitlist
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  )
}
