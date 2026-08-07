/**
 * whatsapp.js — WhatsApp inquiry utility
 *
 * Entirely client-side. No backend, no API call.
 * Builds a wa.me deep-link with a pre-filled, URL-encoded message
 * from the contact form field values.
 */

/** Studio WhatsApp number in E.164 format (no '+' prefix for wa.me) */
export const WHATSAPP_NUMBER = '94772846001'

/**
 * Required field keys — anything missing or empty triggers a validation error.
 * @type {string[]}
 */
const REQUIRED_FIELDS = ['fullName', 'phone', 'email', 'service']

/**
 * Validate form values.
 *
 * @param {object} values - Form field values keyed by field name
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateForm(values) {
  const errors = {}

  REQUIRED_FIELDS.forEach((field) => {
    if (!values[field] || String(values[field]).trim() === '') {
      const labels = {
        fullName: 'Full name',
        phone: 'Contact number',
        email: 'Email address',
        service: 'Service needed',
      }
      errors[field] = `${labels[field] ?? field} is required.`
    }
  })

  // Basic email format check
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

/**
 * Build a formatted WhatsApp message string from form values.
 *
 * @param {object} values
 * @param {string} values.fullName
 * @param {string} values.phone
 * @param {string} values.email
 * @param {string} [values.location]
 * @param {string} values.service
 * @param {string} [values.budget]
 * @param {string} [values.message]
 * @returns {string} Formatted plain-text message
 */
function buildMessage(values) {
  const {
    fullName,
    phone,
    email,
    location = 'Not specified',
    service,
    budget = 'Not specified',
    message = '',
  } = values

  return [
    'New Inquiry from Website',
    '--------------------------',
    `Name: ${fullName.trim()}`,
    `Phone: ${phone.trim()}`,
    `Email: ${email.trim()}`,
    `Location: ${location.trim() || 'Not specified'}`,
    `Service: ${service}`,
    `Budget: ${budget || 'Not specified'}`,
    '',
    'Message:',
    message.trim() || '(No additional message)',
  ].join('\n')
}

/**
 * Build a wa.me deep-link URL with a pre-filled, URL-encoded message.
 *
 * @param {object} values - Validated form field values
 * @returns {string} Full wa.me URL ready to open in a new tab
 *
 * @example
 * // Sample output:
 * // https://wa.me/94772846001?text=New%20Inquiry%20from%20Website%0A...
 */
export function buildWhatsAppUrl(values) {
  const text = buildMessage(values)
  const encoded = encodeURIComponent(text)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}

/**
 * Open the WhatsApp deep-link in a new browser tab.
 *
 * @param {object} values - Validated form field values
 */
export function openWhatsApp(values) {
  const url = buildWhatsAppUrl(values)
  window.open(url, '_blank', 'noopener,noreferrer')
}
