import { useState } from 'react'
import FormField from '../components/FormField'
import SectionHeader from '../components/SectionHeader'
import CTAButton from '../components/CTAButton'

const INITIAL = { name: '', email: '', subject: '', message: '' }

function validate(f) {
  const errors = {}
  if (!f.name.trim()) errors.name = 'Name is required.'
  if (!f.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!f.message.trim()) errors.message = 'Message is required.'
  return errors
}

export default function ContactPage() {
  const [fields, setFields] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="page-section">
        <div className="section-wrap flex flex-col items-center text-center max-w-xl mx-auto">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-3xl" aria-hidden="true">✉️</div>
          <h1 className="mt-6 text-3xl font-bold">Message Sent!</h1>
          <p className="mt-3 text-white/60">
            Thanks for reaching out, <strong className="text-white">{fields.name}</strong>. We'll get back to you within 1–2 business days.
          </p>
          <CTAButton to="/" variant="primary" className="mt-8">Back to Home</CTAButton>
        </div>
      </div>
    )
  }

  return (
    <div className="page-section">
      <div className="section-wrap max-w-2xl">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Contact Us"
          subtitle="Have a question, partnership inquiry, or just want to connect? We'd love to hear from you."
        />

        <form className="mt-10 space-y-5" onSubmit={handleSubmit} noValidate aria-label="Contact form">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="name" label="Your Name" placeholder="Full name" value={fields.name} onChange={handleChange} error={errors.name} required />
            <FormField id="email" label="Email Address" type="email" placeholder="you@example.com" value={fields.email} onChange={handleChange} error={errors.email} required />
          </div>
          <FormField id="subject" label="Subject" placeholder="What's this about?" value={fields.subject} onChange={handleChange} error={errors.subject} />
          <FormField id="message" label="Message" placeholder="Your message…" value={fields.message} onChange={handleChange} error={errors.message} rows={6} required />
          <button type="submit" className="btn-primary px-8 py-3">Send Message</button>
        </form>
      </div>
    </div>
  )
}
