import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { Check, Copy, Send } from 'lucide-react'
import { useState } from 'react'
import Magnetic from '@/components/ui/Magnetic'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeader'
import SocialIcon from '@/components/ui/SocialIcon'
import { profile, socials } from '@/data/profile'
import { cn, easeOutExpo, spring } from '@/lib/utils'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Enter your name.'
  if (!EMAIL_RE.test(email.trim())) errors.email = 'Enter a valid email address, like name@example.com.'
  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [scope, animate] = useAnimate()

  const update = (field) => (event) => {
    setValues((v) => ({ ...v, [field]: event.target.value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      animate(scope.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.45 })
      return
    }
    const subject = encodeURIComponent(`Hello from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n${values.name} (${values.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's talk about your health"
            description="For consultations, wellness talks, or collaborations, send me a message. For emergencies, contact your nearest hospital."
            className="mb-8 sm:mb-10"
          />

          <span className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-2 text-sm backdrop-blur">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>

          <button
            type="button"
            onClick={copyEmail}
            className="group mt-8 flex items-center gap-3 text-left font-display text-2xl font-semibold break-all sm:text-3xl"
            aria-label={`Copy email address ${profile.email}`}
          >
            <span className="bg-linear-to-r from-current to-current bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              {profile.email}
            </span>
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full border">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'check' : 'copy'}
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 90 }}
                  transition={spring}
                >
                  {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
          <p aria-live="polite" className="mt-2 h-5 text-sm text-muted-foreground">
            {copied ? 'Email address copied.' : ''}
          </p>

          <ul className="mt-8 flex gap-3">
            {socials.map((social) => (
              <li key={social.id}>
                <Magnetic>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-12 place-items-center rounded-full border bg-card/60 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <SocialIcon id={social.id} />
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>

        <div ref={scope}>
          <motion.form
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="space-y-5 rounded-3xl border bg-card/60 p-6 backdrop-blur sm:p-8"
          >
            <Field id="name" label="Name" value={values.name} onChange={update('name')} error={errors.name} autoComplete="name" />
            <Field
              id="email"
              label="Email"
              type="email"
              value={values.email}
              onChange={update('email')}
              error={errors.email}
              autoComplete="email"
            />
            <Field id="message" label="Message" multiline value={values.message} onChange={update('message')} error={errors.message} />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                'relative flex h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-colors duration-500',
                sent ? 'bg-emerald-500 text-white' : 'bg-foreground text-background',
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.span
                    key="sent"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <motion.path
                        d="M5 12l5 5L20 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                      />
                    </svg>
                    Your email app is opening
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    Send message <Send className="size-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.form>
        </div>
      </div>
    </Section>
  )
}

function Field({ id, label, error, multiline = false, className, ...props }) {
  const Comp = multiline ? 'textarea' : 'input'
  const errorId = `${id}-error`
  return (
    <div className={cn(className)}>
      <div className="relative">
        <Comp
          id={id}
          name={id}
          placeholder=" "
          rows={multiline ? 5 : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'peer block w-full resize-none rounded-2xl border bg-background/60 px-4 pt-6 pb-2 text-base transition-colors outline-none focus:border-primary focus:ring-4 focus:ring-primary/15',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/15',
          )}
          {...props}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute top-4 left-4 origin-left text-muted-foreground transition-all duration-300 peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
        >
          {label}
        </label>
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -4 }}
            className="overflow-hidden pt-1.5 pl-1 text-sm text-red-500"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}