import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sound } from '../utils/audio'
import styles from './Contact.module.css'

const MY_EMAIL = 'bismanjotsingh755@gmail.com'

const SOCIAL_LINKS = [
  { label: 'GITHUB // BISMANJOT06', href: 'https://github.com/Bismanjot06', external: true },
  { label: `EMAIL // ${MY_EMAIL.toUpperCase()}`, href: `mailto:${MY_EMAIL}`, external: false },
]

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const errs = {}
    if (!formState.name.trim()) errs.name = 'Name is required'
    if (!formState.email.trim() || !/\S+@\S+\.\S+/.test(formState.email))
      errs.email = 'Valid email is required'
    if (!formState.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleChange = (e) => {
    setFormState((s) => ({ ...s, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) {
      setErrors((e2) => {
        const next = { ...e2 }
        delete next[e.target.name]
        return next
      })
    }
  }

  const handleCopyEmail = () => {
    sound.playClick()
    navigator.clipboard.writeText(MY_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      sound.playBlip(300, 0.08)
      setErrors(errs)
      return
    }

    sound.playClick()
    setIsSubmitting(true)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${MY_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          subject: formState.subject || 'Portfolio Inquiry',
          message: formState.message,
          _subject: `New Portfolio Message from ${formState.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = await response.json()

      if (response.ok || data.success === 'true' || data.success === true) {
        sound.playChord()
        setSubmitted(true)
      } else {
        throw new Error(data.message || 'Submission failed')
      }
    } catch (err) {
      console.warn('FormSubmit failed or offline, providing mailto fallback:', err)
      // Fallback: If network issue occurs, still offer smooth fallback
      setServerError('Direct transmission encountered a network hitch. You can send directly via your email client:')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className={styles.contact} aria-label="Contact and collaboration">
      <div className="container">
        <div className={styles.inner}>
          {/* Left CTA Column */}
          <div className={styles.left}>
            <span className={styles.sublabel}>INITIATE CONVERSATION // 07</span>
            <motion.h2
              className={styles.heading}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            >
              LET'S
              <br />
              BUILD
              <br />
              SOMETHING.
            </motion.h2>

            <p className={styles.subtext}>
              Available for ambitious engineering challenges, creative development,
              real-time interactive experiences, and collaborative full-stack products.
            </p>

            {/* Quick copy email pill */}
            <div className={styles.copyWrapper}>
              <button
                className={styles.copyBtn}
                onClick={handleCopyEmail}
                data-cursor="pointer"
              >
                <span className={styles.copyDot} />
                <span>{copied ? 'EMAIL COPIED TO CLIPBOARD ✓' : `COPY EMAIL: ${MY_EMAIL.toUpperCase()}`}</span>
              </button>
            </div>

            {/* Direct Links */}
            <div className={styles.socials}>
              {SOCIAL_LINKS.map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  className={styles.socialLink}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  onClick={() => sound.playClick()}
                  data-cursor="pointer"
                >
                  <span className={styles.socialLabel}>{label}</span>
                  <span className={styles.socialArrow}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Form Column */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className={styles.success}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className={styles.successIcon} aria-hidden="true">✓</span>
                  <h3 className={styles.successTitle}>TRANSMISSION RECEIVED.</h3>
                  <p className={styles.successText}>
                    Thank you, {formState.name}. Your message has been routed directly to {MY_EMAIL}.
                    I will review your brief and follow up shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  {/* Name */}
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="name">NAME / ORGANIZATION</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your name or studio"
                      disabled={isSubmitting}
                    />
                    {errors.name && <span className={styles.error}>{errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="email">EMAIL ADDRESS</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="client@organization.com"
                      disabled={isSubmitting}
                    />
                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                  </div>

                  {/* Subject */}
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="subject">PROJECT OBJECTIVE</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      className={styles.input}
                      value={formState.subject}
                      onChange={handleChange}
                      placeholder="e.g. Real-Time Telemetry Dashboard / Web3D Experience"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Message */}
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="message">BRIEF & TIMELINE</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Describe what you want to engineer or build..."
                      disabled={isSubmitting}
                    />
                    {errors.message && <span className={styles.error}>{errors.message}</span>}
                  </div>

                  {/* Server Error / Mailto Fallback */}
                  {serverError && (
                    <div className={styles.serverErrorBox}>
                      <p>{serverError}</p>
                      <a
                        href={`mailto:${MY_EMAIL}?subject=${encodeURIComponent(formState.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`From: ${formState.name} (${formState.email})\n\n${formState.message}`)}`}
                        className={styles.fallbackMailto}
                        onClick={() => sound.playClick()}
                      >
                        OPEN DEFAULT MAIL CLIENT →
                      </a>
                    </div>
                  )}

                  {/* Submit button */}
                  <button
                    type="submit"
                    className={`${styles.submit} ${isSubmitting ? styles.submitLoading : ''}`}
                    disabled={isSubmitting}
                    data-cursor-text={isSubmitting ? 'SENDING' : 'TRANSMIT'}
                  >
                    {isSubmitting ? 'TRANSMITTING...' : 'SEND MESSAGE →'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
