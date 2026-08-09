import { useState, useCallback } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { services } from '../../data/services'
import { validateForm, openWhatsApp } from '../../utils/whatsapp'
import './ContactForm.css'

const BUDGET_OPTIONS = [
  'Under LKR 5M',
  'LKR 5M – 15M',
  'LKR 15M – 50M',
  'LKR 50M – 100M',
  'LKR 100M+',
  'To be discussed',
]

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  service: '',
  budget: '',
  message: '',
}

/**
 * ContactForm — WhatsApp inquiry form
 *
 * Entirely client-side. On submit: validates → builds wa.me URL →
 * opens WhatsApp in new tab → shows confirmation. No API calls.
 */
function ContactForm() {
  const [values,      setValues]      = useState(INITIAL_VALUES)
  const [errors,      setErrors]      = useState({})
  const [isLoading,   setIsLoading]   = useState(false)
  const [isConfirmed, setIsConfirmed] = useState(false)

  /* ── Field change handler ──────────────────────────────── */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
    // Clear error for this field as user types
    setErrors(prev => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }, [])

  /* ── Submit handler ────────────────────────────────────── */
  const handleSubmit = useCallback((e) => {
    e.preventDefault()

    // Validate
    const { valid, errors: validationErrors } = validateForm(values)
    if (!valid) {
      setErrors(validationErrors)
      // Scroll to first error field
      const firstErrorKey = Object.keys(validationErrors)[0]
      document.getElementById(`field-${firstErrorKey}`)?.scrollIntoView({
        behavior: 'smooth', block: 'center',
      })
      return
    }

    // Brief loading pulse before opening WhatsApp
    setIsLoading(true)
    setTimeout(() => {
      openWhatsApp(values)
      setIsLoading(false)
      setIsConfirmed(true)
      setValues(INITIAL_VALUES)

      // Hide confirmation after 6 seconds
      setTimeout(() => setIsConfirmed(false), 6000)
    }, 700)
  }, [values])

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact__inner">

        {/* ── Left: Intro ── */}
        <div className="contact__intro">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Start Your Project"
            align="left"
          />
          <p className="contact__intro-body">
            Share a few details about your project and we&rsquo;ll get back
            to you within 24 hours. Prefer to talk directly? Reach us
            on WhatsApp.
          </p>
          <div className="contact__details" aria-label="Direct contact">
            <a href="tel:+94772846001" className="contact__detail-link">
              +94 77 284 6001
            </a>
            <a href="mailto:studio@studio2020.lk" className="contact__detail-link">
              studio@studio2020.lk
            </a>
            <span className="contact__detail-link" style={{ cursor: 'default' }}>
              Colombo, Sri Lanka
            </span>
          </div>
        </div>

        {/* ── Right: Form ── */}
        <form
          className="contact__form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Project inquiry form"
        >
          {/* Row 1: Name + Phone */}
          <div className="contact__row">
            <Field
              id="field-fullName"
              label="Full Name"
              required
              error={errors.fullName}
            >
              <input
                id="field-fullName"
                className="contact__input"
                type="text"
                name="fullName"
                placeholder="Your full name"
                value={values.fullName}
                onChange={handleChange}
                autoComplete="name"
                aria-required="true"
                aria-describedby={errors.fullName ? 'err-fullName' : undefined}
              />
            </Field>

            <Field
              id="field-phone"
              label="Contact Number"
              required
              error={errors.phone}
            >
              <input
                id="field-phone"
                className="contact__input"
                type="tel"
                name="phone"
                placeholder="+94 77 000 0000"
                value={values.phone}
                onChange={handleChange}
                autoComplete="tel"
                aria-required="true"
                aria-describedby={errors.phone ? 'err-phone' : undefined}
              />
            </Field>
          </div>

          {/* Row 2: Email + Location */}
          <div className="contact__row">
            <Field
              id="field-email"
              label="Email Address"
              required
              error={errors.email}
            >
              <input
                id="field-email"
                className="contact__input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                autoComplete="email"
                aria-required="true"
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
            </Field>

            <Field id="field-location" label="Location" error={errors.location}>
              <input
                id="field-location"
                className="contact__input"
                type="text"
                name="location"
                placeholder="City, Country"
                value={values.location}
                onChange={handleChange}
                autoComplete="address-level2"
              />
            </Field>
          </div>

          {/* Row 3: Service + Budget */}
          <div className="contact__row">
            <Field
              id="field-service"
              label="Service Needed"
              required
              error={errors.service}
            >
              <select
                id="field-service"
                className="contact__select"
                name="service"
                value={values.service}
                onChange={handleChange}
                aria-required="true"
                aria-describedby={errors.service ? 'err-service' : undefined}
              >
                <option value="">Select a service</option>
                {services.map(({ id, title }) => (
                  <option key={id} value={title}>{title}</option>
                ))}
              </select>
            </Field>

            <Field id="field-budget" label="Budget Range (optional)" error={errors.budget}>
              <select
                id="field-budget"
                className="contact__select"
                name="budget"
                value={values.budget}
                onChange={handleChange}
              >
                <option value="">Select a range</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </Field>
          </div>

          {/* Message */}
          <Field id="field-message" label="Message (optional)" error={errors.message}>
            <textarea
              id="field-message"
              className="contact__textarea"
              name="message"
              placeholder="Tell us about your project, timeline, or any questions…"
              rows={5}
              value={values.message}
              onChange={handleChange}
            />
          </Field>

          {/* Submit */}
          <div className="contact__submit">
            <Button
              type="submit"
              variant="outline"
              className={isLoading ? 'btn--loading' : ''}
            >
              {isLoading ? 'Opening WhatsApp…' : 'Send via WhatsApp'}
            </Button>

            <p
              className={`contact__confirm${isConfirmed ? ' is-visible' : ''}`}
              role="status"
              aria-live="polite"
            >
              ✓ WhatsApp opened — your message is pre-filled and ready to send.
            </p>
          </div>
        </form>

      </div>
    </section>
  )
}

/* ─── Internal Field wrapper ─────────────────────────────── */
function Field({ id, label, required, error, children }) {
  const errorId = id ? `err-${id.replace('field-', '')}` : undefined

  return (
    <div className={`contact__field${error ? ' contact__field--error' : ''}`}>
      <label className="contact__label" htmlFor={id}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <span id={errorId} className="contact__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export default ContactForm
