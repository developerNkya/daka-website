import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router-dom'
import { contactSchema, subjectSchema, subjects } from '../../supabase/functions/_shared/contact'
import type { ContactInput, ContactValues } from '../../supabase/functions/_shared/contact'
import { TurnstileWidget } from '../components/turnstile'
import { Banner, Button, Hero, SectionTitle, enquiryLink } from '../components/ui'
import { photos } from '../config/media'
import { site } from '../config/site'
import { supabase } from '../lib/backend'

const defaults: ContactInput = { full_name: '', email: '', phone: '', subject: '', message: '', consent: false, website: '' }

const fields = [
  { name: 'full_name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'Enter your full name', maxLength: 100 },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'Enter your email address', maxLength: 254 },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', placeholder: 'Enter your phone number', maxLength: 30 },
] as const

function ContactForm() {
  const location = useLocation()
  const [token, setToken] = useState('')
  const attempt = useRef<{ payload: string; id: string } | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const [feedback, setFeedback] = useState<{ success: boolean; text: string }>()
  const { register, handleSubmit, setValue, getValues, reset, formState: { errors, isSubmitting } } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema), defaultValues: defaults,
  })
  const [database, setDatabase] = useState(false)
  useEffect(() => { setDatabase(Boolean(document.querySelector('meta[name="daka-workspace"]'))) }, [])
  const canSubmit = database || Boolean(supabase && site.turnstileKey)

  useEffect(() => {
    const query = new URLSearchParams(location.search)
    const subject = subjectSchema.safeParse(query.get('subject'))
    if (subject.success) setValue('subject', subject.data, { shouldValidate: Boolean(getValues('subject')) })
    const topic = query.get('topic')?.trim().slice(0, 160)
    if (topic && !getValues('message')) setValue('message', `I’d like to enquire about ${topic}.\n\n`)
  }, [location.search, setValue, getValues])

  async function submit(data: ContactValues) {
    if (database) {
      setFeedback(undefined)
      try {
        const response = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json',
            'X-CSRF-TOKEN': document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '' },
          body: JSON.stringify({ name: data.full_name, email: data.email, phone: data.phone,
            subject: data.subject, message: data.message, website: data.website }),
        })
        const result = await response.json()
        if (!response.ok) throw new Error(Object.values(result.errors ?? {}).flat().join(' ') || result.message || 'Could not send your message. Please try again.')
        reset(defaults)
        setFeedback({ success: true, text: result.message })
      } catch (error) {
        setFeedback({ success: false, text: error instanceof Error ? error.message : 'Connection unavailable. Please try again.' })
      }
      return
    }
    if (!supabase || !site.turnstileKey) {
      setFeedback({ success: false, text: 'Online submissions are currently unavailable. Please try again later.' })
      return
    }
    if (!token) {
      setFeedback({ success: false, text: 'Complete the verification before sending your message.' })
      return
    }
    setFeedback(undefined)
    try {
      const payload = JSON.stringify(data)
      if (attempt.current?.payload !== payload) attempt.current = { payload, id: crypto.randomUUID() }
      const { error } = await supabase.functions.invoke('contact-submit', {
        body: { ...data, request_id: attempt.current.id, captcha: token },
      })
      if (error) {
        const response = error.context as Response | undefined
        if (response?.status === 429) {
          setFeedback({ success: false, text: 'Too many messages have been sent. Please try again later.' })
        } else if (response?.status === 403) {
          setFeedback({ success: false, text: 'Verification expired. Please complete it again.' })
        } else {
          setFeedback({ success: false, text: 'We couldn’t send your message. Please try again.' })
        }
        return
      }
      attempt.current = null
      reset(defaults)
      setFeedback({ success: true, text: 'Message received. Thank you for getting in touch with DaKa World.' })
    } catch {
      setFeedback({ success: false, text: 'We couldn’t send your message. Please try again.' })
    } finally {
      setToken('')
      setResetKey((value) => value + 1)
    }
  }

  return <section id="message-form" className="form-card contact-form-card" aria-labelledby="message-heading" tabIndex={-1}>
    <h2 id="message-heading">Send us a message</h2>
    {!canSubmit && <p className="form-notice">Online submissions are currently unavailable.</p>}
    <form noValidate onSubmit={handleSubmit(submit, () => setFeedback(undefined))} aria-busy={isSubmitting}>
      {fields.map(({ name, label, ...attributes }) => <div className="field" key={name}>
        <label htmlFor={name}>{label}{name === 'phone' && <small> (optional)</small>}</label>
        <input {...register(name)} {...attributes} id={name} required={name !== 'phone'} aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-error` : undefined} />
        {errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name].message}</p>}
      </div>)}
      <div className="field">
        <label htmlFor="subject">Subject</label>
        <select {...register('subject')} id="subject" required aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined}>
          <option value="">Select a subject</option>{subjects.map((subject) => <option key={subject}>{subject}</option>)}
        </select>
        {errors.subject && <p className="field-error" id="subject-error">{errors.subject.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea {...register('message')} id="message" rows={5} maxLength={3000} placeholder="Type your message here" required
          aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
        {errors.message && <p className="field-error" id="message-error">{errors.message.message}</p>}
      </div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="website">Website</label><input {...register('website')} id="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="field">
        <div className="consent-field"><input {...register('consent')} type="checkbox" id="consent" required
          aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
          <div><label htmlFor="consent">I agree to the</label> <Link to="/privacy" target="_blank" rel="noopener">privacy policy<span className="sr-only"> (opens in a new tab)</span></Link>.</div>
        </div>
        {errors.consent && <p className="field-error" id="consent-error">{errors.consent.message}</p>}
      </div>
      {canSubmit && !database && <TurnstileWidget siteKey={site.turnstileKey} onToken={setToken} resetKey={resetKey} />}
      <button type="submit" className="button button--primary" disabled={isSubmitting}>
        {isSubmitting ? <><span className="spinner" /> Sending message…</> : <>Send message <ArrowRight size={18} aria-hidden="true" /></>}
      </button>
      {feedback && <p role={feedback.success ? 'status' : 'alert'} className={feedback.success ? 'success-message' : 'field-error'}>{feedback.text}</p>}
    </form>
  </section>
}

export default function Contact() {
  return <>
    <Hero title={<>Let’s<br /><em>connect.</em></>} description="Have a question, enquiry or partnership idea? We’d like to hear from you."
      image={photos.contact} variant="contact" />
    <div className="section container contact-grid">
      <section>
        <SectionTitle title="Get in touch" />
        <dl className="contact-list">
          <div><dt><span className="icon-tile"><MapPin aria-hidden="true" /></span>Location</dt><dd>{site.contactAddress || site.location}</dd></div>
          <div><dt><span className="icon-tile"><Mail aria-hidden="true" /></span>Email</dt><dd>{site.contactEmail ? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : 'To be confirmed'}</dd></div>
          <div><dt><span className="icon-tile"><Phone aria-hidden="true" /></span>Telephone</dt><dd>{site.contactPhone ? <a href={`tel:${site.contactPhone.replace(/[^+\d]/g, '')}`}>{site.contactPhone}</a> : 'To be confirmed'}</dd></div>
        </dl>
        <div className="contact-map">
          <h3>Find us in Dar es Salaam</h3>
          <iframe title="Map of central Dar es Salaam" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src="https://www.openstreetmap.org/export/embed.html?bbox=39.24%2C-6.85%2C39.32%2C-6.78&amp;layer=mapnik" />
          <a href="https://www.openstreetmap.org/#map=13/-6.82/39.28" target="_blank" rel="noopener noreferrer">View larger map<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </section>
      <ContactForm />
    </div>
    <section className="section section--mint">
      <div className="container">
        <Banner light title={<>Let’s create opportunities <em>together.</em></>} image={photos.contactPartnership}
          actions={<Button to={enquiryLink('Business Partnerships')} icon="right">Explore Partnerships</Button>}>
          Explore a partnership that connects your business with new markets, organisations or financing partners.
        </Banner>
      </div>
    </section>
  </>
}
