import { useState, useRef, useEffect } from 'react'
import { contacts } from '../../data/contacts'
import { sendContactMessage } from '../../services/contactService'
import styles from './ContactSection.module.css'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function legacyCopy(text) {
  const previousFocus = document.activeElement
  const field = Object.assign(document.createElement('textarea'), { value: text })
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0'
  document.body.append(field)
  field.select()
  try {
    return document.execCommand('copy')
  } finally {
    field.remove()
    previousFocus?.focus?.({ preventScroll: true })
  }
}

function validateField(field, value) {
  const trimmed = value.trim()
  if (field === 'name') {
    if (!trimmed) return 'Please enter your name.'
    if (trimmed.length > 100) return 'Name must be 100 characters or fewer.'
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    if (!EMAIL_REGEX.test(trimmed)) return 'Enter an email address in the format you@example.com.'
  }
  if (field === 'message') {
    if (!trimmed) return 'Please enter a message.'
    if (trimmed.length > 5000) return 'Message must be 5000 characters or fewer.'
  }
  return ''
}

export default function ContactSection() {
  const [copyState, setCopyState] = useState({})
  const timersRef = useRef({})
  const lastStatusMessageRef = useRef('')

  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' })
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [isSending, setIsSending] = useState(false)
  const [formStatus, setFormStatus] = useState({ type: '', text: '' })

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      Object.values(timers).forEach(clearTimeout)
    }
  }, [])

  const handleCopy = async (label, value) => {
    let ok = false
    try {
      await navigator.clipboard.writeText(value)
      ok = true
    } catch {
      ok = legacyCopy(value)
    }

    clearTimeout(timersRef.current[label])
    let announcement = ok ? 'Copied' : 'Copy failed'
    if (announcement === lastStatusMessageRef.current) announcement += '\u00A0'
    lastStatusMessageRef.current = announcement

    setCopyState((prev) => ({
      ...prev,
      [label]: { status: ok ? 'copied' : 'failed', message: announcement },
    }))

    timersRef.current[label] = setTimeout(() => {
      setCopyState((prev) => {
        const next = { ...prev }
        delete next[label]
        return next
      })
    }, 2000)
  }

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
    if (formStatus.text) setFormStatus({ type: '', text: '' })
  }

  const handleBlur = (field) => {
    if (!form[field] && !touched[field]) return
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form[field]) }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSending) return

    const nextErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      message: validateField('message', form.message),
    }

    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.message) {
      messageRef.current?.focus()
      return
    }

    setIsSending(true)
    setFormStatus({ type: '', text: 'Sending message...' })

    try {
      await sendContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        website: form.website,
      })

      setForm({ name: '', email: '', message: '', website: '' })
      setTouched({})
      setErrors({})
      setFormStatus({ type: 'success', text: 'Message sent! Thanks for reaching out.' })
    } catch (err) {
      setFormStatus({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please email directly.',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" tabIndex={-1} className={`section ${styles.contact}`}>
      <div className="container">
        <p className="section-title">Contact</p>
        <div className={styles.layout}>
          <div className={styles.left}>
            <div className={styles.intro}>
              <h2 id="contact-form-heading" className={styles.heading}>
                Let&apos;s work together.
              </h2>
              <p className={styles.sub}>
                Open to full-time roles, freelance projects, and interesting collaborations.
                Send a message directly to my inbox or reach out via the channels below.
              </p>
            </div>

            <form
              className={styles.form}
              action="/api/contact"
              method="POST"
              aria-labelledby="contact-form-heading"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Honeypot field hidden from users and assistive tech */}
              <div className={styles.visuallyHidden} aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                />
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.fieldLabel}>
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    maxLength={100}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`${styles.input} ${errors.name ? styles.inputInvalid : ''}`}
                    required
                  />
                  {errors.name && (
                    <p id="contact-name-error" className={styles.errorMsg}>
                      Error: {errors.name}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.fieldLabel}>
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    maxLength={254}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`${styles.input} ${errors.email ? styles.inputInvalid : ''}`}
                    required
                  />
                  {errors.email && (
                    <p id="contact-email-error" className={styles.errorMsg}>
                      Error: {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.fieldLabel}>
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={5000}
                  placeholder="Tell me about your role or project..."
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${styles.textarea} ${errors.message ? styles.inputInvalid : ''}`}
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className={styles.errorMsg}>
                    Error: {errors.message}
                  </p>
                )}
              </div>

              <div className={styles.formActions}>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={isSending}
                >
                  {isSending ? 'Sending...' : 'Send Message'}
                </button>
                <p
                  className={`${styles.formStatus} ${
                    formStatus.type === 'success'
                      ? styles.statusSuccess
                      : formStatus.type === 'error'
                        ? styles.statusError
                        : ''
                  }`}
                  role="status"
                >
                  {formStatus.text}
                </p>
              </div>
            </form>
          </div>

          <div className={styles.items}>
            {contacts.map((c) => {
              const state = copyState[c.label]
              return (
                <div key={c.label} className={styles.item}>
                  <a
                    href={c.href}
                    className={styles.itemLink}
                    {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <span className={styles.label}>{c.label}</span>
                    <span className={styles.value}>{c.value}</span>
                  </a>

                  {c.copyable && (
                    <span className={styles.copyWrap}>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        aria-label={`Copy ${c.label}`}
                        data-copied={state?.status === 'copied' ? '' : undefined}
                        data-failed={state?.status === 'failed' ? '' : undefined}
                        onClick={() => handleCopy(c.label, c.value)}
                      >
                        {state?.status === 'copied' ? (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
                          </svg>
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <rect x="5" y="5" width="8" height="9" stroke="currentColor" strokeWidth="1.4" />
                            <path d="M3 11V3H10" stroke="currentColor" strokeWidth="1.4" />
                          </svg>
                        )}
                      </button>
                      <span
                        className={`${styles.tip} ${state ? styles.tipVisible : ''}`}
                        role="status"
                      >
                        {state?.message || ''}
                      </span>
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
