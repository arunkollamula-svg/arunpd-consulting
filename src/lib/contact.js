import { site } from '../config/site'

// VITE_WEB3FORMS_KEY is the name the previous site used in Vercel; both are accepted.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || import.meta.env.VITE_WEB3FORMS_KEY
export const isEmailServiceConfigured = Boolean(ACCESS_KEY)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton|protonmail)\./i

export const budgetOptions = ['Under $5k', '$5k – $15k', '$15k – $50k', '$50k – $100k', '$100k+', 'Not sure yet']

export function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const description = values.description.trim()
  if (name.length < 2) errors.name = 'Please enter your full name.'
  else if (name.length > 100) errors.name = 'Name is too long.'
  if (!email) errors.email = 'Please enter your business email.'
  else if (!EMAIL_RE.test(email) || email.length > 160) errors.email = 'Please enter a valid email address.'
  if (values.company.trim().length > 120) errors.company = 'Company name is too long.'
  if (!values.service) errors.service = 'Please choose the service you need.'
  if (description.length < 20) errors.description = 'Please describe your project in at least 20 characters.'
  else if (description.length > 4000) errors.description = 'Please keep the description under 4,000 characters.'
  return errors
}

// Soft hint only — personal addresses are accepted.
export const looksPersonal = (email) => FREE_MAIL.test(email)

function buildBody(v) {
  return [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Company: ${v.company || '—'}`,
    `Service: ${v.service}`,
    `Budget: ${v.budget || '—'}`,
    '',
    v.description,
  ].join('\n')
}

/**
 * Sends the inquiry. Uses Web3Forms when VITE_WEB3FORMS_ACCESS_KEY is set;
 * otherwise opens the visitor's email client with a pre-filled message.
 * Returns { ok: true, via: 'api' | 'mailto' } or throws.
 */
export async function submitInquiry(values) {
  const subject = `New inquiry: ${values.service} — ${values.name}${values.company ? ` (${values.company})` : ''}`

  if (!isEmailServiceConfigured) {
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody(values))}`
    return { ok: true, via: 'mailto' }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: 'arunpd.com',
        replyto: values.email,
        name: values.name,
        email: values.email,
        company: values.company || '—',
        service: values.service,
        budget: values.budget || '—',
        message: values.description,
        botcheck: values.botcheck || '',
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.success) throw new Error(data.message || 'The message could not be sent.')
    return { ok: true, via: 'api' }
  } finally {
    clearTimeout(timeout)
  }
}
