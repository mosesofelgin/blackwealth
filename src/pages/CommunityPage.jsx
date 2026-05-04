import { useState } from 'react'
import FormField from '../components/FormField'
import SectionHeader from '../components/SectionHeader'
import CTAButton from '../components/CTAButton'

const features = [
  { icon: '👤', title: 'Member Profiles', desc: 'Showcase your skills, business, and community involvement.' },
  { icon: '🤝', title: 'Local Networking', desc: 'Connect with entrepreneurs, professionals, and community leaders.' },
  { icon: '💼', title: 'Jobs Board', desc: 'Post and find opportunities within the Black business ecosystem.' },
  { icon: '📅', title: 'Events', desc: 'Discover and attend local business, cultural, and empowerment events.' },
  { icon: '💬', title: 'Collaboration Posts', desc: 'Share ideas, find partners, and build together.' },
  { icon: '📚', title: 'Resource Sharing', desc: 'Access and contribute to a growing library of wealth-building content.' },
]

export default function CommunityPage() {
  const [fields, setFields] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({})
  const [joined, setJoined] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!fields.name.trim()) errs.name = 'Name is required.'
    if (!fields.email.trim()) {
      errs.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setJoined(true)
  }

  return (
    <div className="page-section">
      <div className="section-wrap">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeader
            eyebrow="Community"
            title="Join the Movement"
            subtitle="Phase one starts with signup. We're building a space where Black entrepreneurs, professionals, and community members can connect, grow, and thrive together."
            center
          />
        </div>

        {/* Features grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon, title, desc }) => (
            <div key={title} className="card p-5">
              <div className="text-2xl" aria-hidden="true">{icon}</div>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-white/55">{desc}</p>
              <span className="mt-3 inline-block text-xs font-medium text-gold/70">Coming Soon</span>
            </div>
          ))}
        </div>

        {/* Waitlist form */}
        <div className="mt-16 mx-auto max-w-xl">
          <div className="card p-8">
            {joined ? (
              <div role="status" aria-live="polite" className="text-center">
                <div className="text-4xl" aria-hidden="true">🎉</div>
                <h2 className="mt-4 text-2xl font-bold">You're on the list!</h2>
                <p className="mt-2 text-sm text-white/60">
                  Welcome, <strong className="text-white">{fields.name}</strong>! We'll notify you as soon as community features go live.
                </p>
                <CTAButton to="/" variant="secondary" className="mt-6">Back to Home</CTAButton>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold">Join the Waitlist</h2>
                <p className="mt-2 text-sm text-white/60">Be first to know when community features launch.</p>
                <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate aria-label="Community waitlist form">
                  <FormField id="name" label="Your Name" placeholder="Full name" value={fields.name} onChange={handleChange} error={errors.name} required />
                  <FormField id="email" label="Email Address" type="email" placeholder="you@example.com" value={fields.email} onChange={handleChange} error={errors.email} required />
                  <button type="submit" className="btn-green w-full justify-center py-3">
                    Join Community Waitlist
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
