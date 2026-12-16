import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, ArrowRight, CircleCheck, Loader2 } from 'lucide-react'
import { serviceOptions } from '../../data/services'
import { budgetOptions, isEmailServiceConfigured, looksPersonal, submitInquiry, validate } from '../../lib/contact'
import { site } from '../../config/site'
import Button from '../ui/Button'
import { Input } from '@/components/shadcn/input'
import { Textarea } from '@/components/shadcn/textarea'
import { Label } from '@/components/shadcn/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn/select'
import { pauseSmoothScroll } from '@/lib/smoothScroll'

const initial = { name: '', email: '', company: '', service: '', budget: '', description: '', botcheck: '' }

function Field({ id, label, error, hint, optional, children }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm leading-normal font-medium text-fg/90">
        <span>{label}{!optional && <span className="text-electric-400" aria-hidden="true"> *</span>}</span>
        {optional && <span className="text-xs font-normal text-fg-subtle">Optional</span>}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
          <AlertCircle className="size-3.5" aria-hidden="true" /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-fg-subtle">{hint}</p>
      ) : null}
    </div>
  )
}

export default function ContactForm({ defaultService = '' }) {
  const uid = useId()
  const [values, setValues] = useState(initial)
  // Pre-select the service passed in the URL (?service=…) once it is known.
  useEffect(() => {
    if (serviceOptions.includes(defaultService)) setValues((v) => ({ ...v, service: defaultService }))
  }, [defaultService])
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error
  const [serverError, setServerError] = useState('')
  const startedAt = useRef(Date.now())
  const formRef = useRef(null)

  const id = (k) => `${uid}-${k}`
  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(values)) }
  const aria = (k) => ({
    id: id(k),
    name: k,
    'aria-invalid': errors[k] && touched[k] ? 'true' : undefined,
    'aria-describedby': errors[k] && touched[k] ? `${id(k)}-error` : undefined,
  })

  const pickService = (e) => {
    const next = { ...values, service: e.target.value }
    setValues(next)
    setTouched((t) => ({ ...t, service: true }))
    setErrors(validate(next))
  }

  async function onSubmit(e) {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, company: true, service: true, description: true })
    if (Object.keys(errs).length) {
      formRef.current?.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus()
      return
    }
    // Silently drop obvious bots (honeypot filled, or submitted implausibly fast).
    if (values.botcheck || Date.now() - startedAt.current < 2500) { setStatus('sent'); return }

    setStatus('sending'); setServerError('')
    try {
      const { via } = await submitInquiry(values)
      setStatus(via === 'mailto' ? 'mailto' : 'sent')
      if (via === 'api') setValues(initial)
    } catch (err) {
      setStatus('error')
      setServerError(err.name === 'AbortError' ? 'The request timed out.' : err.message)
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-center px-4 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
          <CircleCheck className="size-7" aria-hidden="true" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-fg">Thank you — your inquiry is in.</h2>
        <p className="mt-3 max-w-md text-fg-muted">I review every message personally and will reply to you by email, usually within one to two business days.</p>
        <Button variant="secondary" className="mt-8" onClick={() => { setStatus('idle'); startedAt.current = Date.now() }}>Send another inquiry</Button>
      </div>
    )
  }

  const showEmailHint = touched.email && !errors.email && looksPersonal(values.email)

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-req`} className="space-y-6">
      <p id={`${uid}-req`} className="text-xs text-fg-subtle">Fields marked <span className="text-electric-400">*</span> are required.</p>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" value={values.botcheck} onChange={set('botcheck')} name="botcheck" /></label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id('name')} label="Name" error={touched.name && errors.name}>
          <Input {...aria('name')} type="text" autoComplete="name" placeholder="Your full name" value={values.name} onChange={set('name')} onBlur={blur('name')} maxLength={100} />
        </Field>
        <Field id={id('email')} label="Business Email" error={touched.email && errors.email} hint={showEmailHint ? 'A company email helps me understand your context — but personal email is fine too.' : undefined}>
          <Input {...aria('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" value={values.email} onChange={set('email')} onBlur={blur('email')} maxLength={160} />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id('company')} label="Company" optional error={touched.company && errors.company}>
          <Input {...aria('company')} type="text" autoComplete="organization" placeholder="Organisation name" value={values.company} onChange={set('company')} onBlur={blur('company')} maxLength={120} />
        </Field>
        <Field id={id('budget')} label="Project Budget" optional>
          <Select
            name="budget"
            value={values.budget}
            onValueChange={(v) => setValues((cur) => ({ ...cur, budget: v }))}
            onOpenChange={pauseSmoothScroll}
          >
            <SelectTrigger id={id('budget')} className="w-full">
              <SelectValue placeholder="Select a range" />
            </SelectTrigger>
            <SelectContent position="popper" sideOffset={6} data-lenis-prevent className="w-(--radix-select-trigger-width)">
              {budgetOptions.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-fg/90">Service Required<span className="text-electric-400" aria-hidden="true"> *</span></legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-invalid={touched.service && errors.service ? 'true' : undefined} aria-describedby={touched.service && errors.service ? `${id('service')}-error` : undefined}>
          {serviceOptions.map((s) => (
            <label key={s} className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-electric-400 ${values.service === s ? 'border-electric-400/60 bg-electric-500/12 text-fg' : 'border-white/10 text-fg-muted hover:border-white/20 hover:text-fg'}`}>
              <input type="radio" name="service" value={s} checked={values.service === s} onChange={pickService} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
        {touched.service && errors.service && (
          <p id={`${id('service')}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
            <AlertCircle className="size-3.5" aria-hidden="true" /> {errors.service}
          </p>
        )}
      </fieldset>

      <Field id={id('description')} label="Project Description" error={touched.description && errors.description}>
        <Textarea {...aria('description')} rows={6} className="resize-y" placeholder="What are you looking to build or improve? Any context on timelines, data, systems or constraints is helpful." value={values.description} onChange={set('description')} onBlur={blur('description')} maxLength={4000} />
        <p className="mt-1.5 text-right font-mono text-[0.68rem] text-fg-subtle" aria-live="polite">{values.description.length}/4000</p>
      </Field>

      {status === 'error' && (
        <div role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          <p className="font-medium">Your message couldn&apos;t be sent. {serverError}</p>
          <p className="mt-1 text-red-200/80">Please try again, or email me directly at <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
        </div>
      )}
      {status === 'mailto' && (
        <div role="status" className="rounded-xl border border-electric-400/30 bg-electric-500/10 p-4 text-sm text-fg">
          Your email app should now be open with your inquiry pre-filled — just press send. If nothing opened, email <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
        </div>
      )}

      <div className="flex flex-col-reverse items-center gap-4 pt-2 sm:flex-row sm:justify-between">
        <p className="text-xs text-fg-subtle">Your details are used only to respond to this inquiry.</p>
        <Button type="submit" size="lg" disabled={status === 'sending'} className="w-full sm:w-auto">
          {status === 'sending' ? <><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…</> : <>Submit Inquiry <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></>}
        </Button>
      </div>
      {!isEmailServiceConfigured && import.meta.env.DEV && (
        <p className="rounded-lg border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200">
          Dev note: VITE_WEB3FORMS_ACCESS_KEY is not set, so submissions open the visitor&apos;s email client. See README.
        </p>
      )}
    </form>
  )
}
