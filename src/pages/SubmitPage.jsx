import { useState } from 'react'
import { categories } from '../data/businesses'
import FormField from '../components/FormField'
import SectionHeader from '../components/SectionHeader'
import CTAButton from '../components/CTAButton'

const INITIAL = {
  businessName: '', ownerName: '', email: '', phone: '',
  category: '', location: '', website: '', description: '',
}

function validate(fields) {
  const errors = {}
  if (!fields.businessName.trim()) errors.businessName = 'Business name is required.'
  if (!fields.ownerName.trim()) errors.ownerName = 'Owner name is required.'
  if (!fields.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!fields.phone.trim()) errors.phone = 'Phone number is required.'
  if (!fields.category) errors.category = 'Please select a category.'
  if (!fields.location.trim()) errors.location = 'Location is required.'
  return errors
}

export default function SubmitPage() {
  const [fields, setFields] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="page-section">
        <div className="section-wrap flex flex-col items-center text-center max-w-xl mx-auto">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-wealthGreen/20 text-3xl" aria-hidden="true">✓</div>
          <h1 className="mt-6 text-3xl font-bold">Submission Received!</h1>
          <p className="mt-3 text-white/60">
            Thank you for submitting <strong className="text-white">{fields.businessName}</strong>. Our team will review your listing and reach out within 3–5 business days.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CTAButton to="/directory" variant="primary">Browse the Directory</CTAButton>
            <CTAButton to="/" variant="secondary">Back to Home</CTAButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-section">
      <div className="section-wrap max-w-3xl">
        <SectionHeader
          eyebrow="Get Listed"
          title="Submit Your Business"
          subtitle="Complete this form to be reviewed for the directory. Fields marked with * are required. Backend integration can be connected in Phase 3."
        />

        <form className="mt-10 space-y-6" onSubmit={handleSubmit} noValidate aria-label="Business submission form">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="businessName" label="Business Name" placeholder="e.g. Bronzeville Soul Kitchen" value={fields.businessName} onChange={handleChange} error={errors.businessName} required />
            <FormField id="ownerName" label="Owner Name" placeholder="Full name" value={fields.ownerName} onChange={handleChange} error={errors.ownerName} required />
            <FormField id="email" label="Email Address" type="email" placeholder="you@example.com" value={fields.email} onChange={handleChange} error={errors.email} required />
            <FormField id="phone" label="Phone Number" type="tel" placeholder="(312) 555-0100" value={fields.phone} onChange={handleChange} error={errors.phone} required />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="form-label">
                Category <span className="text-gold" aria-hidden="true">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={fields.category}
                onChange={handleChange}
                required
                aria-required="true"
                className={`form-input ${errors.category ? 'border-red-500/60' : ''}`}
              >
                <option value="">Select a category</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p role="alert" className="mt-1 text-xs text-red-400">{errors.category}</p>}
            </div>
            <FormField id="location" label="Location" placeholder="City, State" value={fields.location} onChange={handleChange} error={errors.location} required />
          </div>

          <FormField id="website" label="Website URL" type="url" placeholder="https://yourbusiness.com" value={fields.website} onChange={handleChange} error={errors.website} />
          <FormField id="description" label="Business Description" placeholder="Tell us about your business, what you offer, and what makes you unique…" value={fields.description} onChange={handleChange} error={errors.description} rows={5} />

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="btn-primary px-8 py-3">
              Submit Listing
            </button>
            <p className="text-xs text-white/40">No backend calls are made — this is a frontend-only demo.</p>
          </div>
        </form>
      </div>
    </div>
  )
}
