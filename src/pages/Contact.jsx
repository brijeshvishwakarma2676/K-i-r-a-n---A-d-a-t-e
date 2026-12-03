import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import Seo, { breadcrumbLd, studioLd } from '../components/Seo'
import { ease, SplitText } from '../components/Motion'
import { site, whatsappLink } from '../data/site'
import { projectBySlug, workPath } from '../data/projects'
import { submitEnquiry, mailtoFor } from '../utils/enquiry'
import { T, useLang, useT } from '../i18n'

const TYPES = ['A work on this site', 'A commission', 'An exhibition or collaboration', 'Press', 'Something else']
const EMPTY = { name: '', email: '', phone: '', type: '', location: '', message: '' }

/*
  A message being written is kept for the visit (this tab only), so going to look at a work and
  coming back, or pressing Back, does not lose it. It is dropped once sent, or with "Clear the form".
*/
const DRAFT = 'enquiry-draft'
const readDraft = () => {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT) || 'null')
  } catch {
    return null
  }
}
const writeDraft = (draft) => {
  try {
    if (draft) sessionStorage.setItem(DRAFT, JSON.stringify(draft))
    else sessionStorage.removeItem(DRAFT)
  } catch { /* private mode: the draft lasts while the page is open */ }
}
const isEmpty = (v) => Object.values(v).every((x) => !String(x).trim())

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!v.email.trim()) e.email = 'Enter your email address so we can reply.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter an email address in the format name@example.com.'
  if (v.phone && !/^[+()\d\s-]{7,}$/.test(v.phone.trim())) e.phone = 'Enter a phone number using digits, spaces and + only.'
  if (!v.type) e.type = 'Choose what you are writing about.'
  if (v.message.trim().length < 20) e.message = 'Write a little more, at least 20 characters.'
  return e
}

export default function Contact() {
  // /contact?work=<slug> arrives from a work's page and starts the message about that work.
  const [params] = useSearchParams()
  const t = useT()
  const slug = params.get('work')
  const work = projectBySlug[slug]
  // Starts empty, as pre-rendered; once the page is taken over it picks up the draft, or starts the
  // message about the work it was opened from (a different work than the draft's starts afresh).
  const [values, setValues] = useState(EMPTY)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const draft = readDraft()
    if (work && draft?.work !== slug) setValues({ ...EMPTY, type: 'A work on this site', message: t('I would like to know more about {title}.', { title: work.title }) })
    else if (draft?.values) setValues({ ...EMPTY, ...draft.values })
    setLoaded(true)
  }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | failed
  const [result, setResult] = useState(null)
  const formRef = useRef(null)
  const { lang } = useLang()
  // When the form was opened, and its hidden field (people never see it; robots fill it in):
  // both tell a robot's message from a person's (utils/enquiry.js).
  const startedAt = useRef(0)
  const trap = useRef(null)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  useEffect(() => {
    if (!loaded) return
    writeDraft(status === 'done' || isEmpty(values) ? null : { values, work: slug })
  }, [values, status, loaded, slug])

  const clear = () => {
    setValues(EMPTY)
    setTouched({})
    setErrors({})
    writeDraft(null)
    formRef.current?.querySelector('[name="type"]')?.focus()
  }

  const set = (name) => (e) => {
    const next = { ...values, [name]: e.target.value }
    setValues(next)
    if (touched[name] || errors[name]) setErrors(validate(next))
  }
  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }

  async function onSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])))
    const first = ['type', 'name', 'email', 'phone', 'message'].find((k) => found[k])
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const r = await submitEnquiry(values, {
        work: work ? { title: work.title, url: `${site.url}${workPath(work)}` } : null,
        lang,
        page: window.location.href,
        startedAt: startedAt.current,
        trap: trap.current?.value,
      })
      setResult({ ...r, data: values })
      setStatus('done')
    } catch {
      setStatus('failed')
    }
  }

  const show = (name) => touched[name] && errors[name]

  return (
    <>
      <Seo
        title="Contact"
        description="Contact sculptor Kiran Adate and Invent Fine Art, Mumbai: about a work, a commission, an exhibition or press. Studio visits are by appointment."
        jsonLd={[{ '@context': 'https://schema.org', '@type': 'ContactPage', url: `${site.url}/contact`, mainEntity: studioLd() }, breadcrumbLd([{ name: 'Contact', path: '/contact' }])]}
      />
      <header className="wrap pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <SplitText as="h1" className="display col-span-12 text-[clamp(3.4rem,1.8rem+7vw,9rem)] font-light leading-[0.86] md:col-span-8" text="Contact" immediate delay={0.3} />
          <p className="col-span-12 max-w-[44ch] self-end text-[1.04rem] md:col-span-4">
            {t('About a work on this site, a commission, an exhibition or press. Studio visits are by appointment.')}
          </p>
        </div>
      </header>

      <section className="wrap grid grid-cols-12 gap-x-6 gap-y-20 py-20 md:py-28">
        <div className="col-span-12 lg:col-span-7">
          <AnimatePresence mode="wait" initial={false}>
            {status === 'done' ? (
              <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} role="status" className="border-t border-ink pt-8">
                {result?.sent ? (
                  <>
                    <SplitText as="h2" className="display text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight" text="Thank you." />
                    <p className="mt-4 max-w-[48ch]">{t('Your message has reached the studio, {first}. The reply will come from {email}.', { first: result.data.name.split(' ')[0], email: site.email })}</p>
                  </>
                ) : (
                  <>
                    <SplitText as="h2" className="display text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight" text="Your message is ready to send." />
                    <p className="mt-4 max-w-[52ch]">
                      {t('This website is not yet connected to the studio’s inbox, so nothing has been sent. Open the message in your email app to send it as it is.')}
                    </p>
                    <a href={mailtoFor(result.data)} className="arrow-link mt-8">{t('Open in email')}</a>
                  </>
                )}
                <button
                  type="button"
                  className="text-link ml-0 mt-8 block text-[0.95rem]"
                  onClick={() => {
                    setValues(EMPTY)
                    setTouched({})
                    setErrors({})
                    setStatus('idle')
                  }}
                >
                  {t('Write another message')}
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" ref={formRef} onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
                <fieldset className="border-0 p-0">
                  <legend className="display mb-6 text-[1.7rem]">{t('What are you writing about?')}</legend>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-describedby={show('type') ? 'type-error' : undefined} aria-invalid={!!show('type')}>
                    {TYPES.map((type) => (
                      <label key={type} className={`cursor-pointer rounded-full border px-4 py-2 text-[0.9rem] transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-geru ${values.type === type ? 'border-geru bg-geru text-paper' : 'border-ink/20 hover:border-ink'}`}>
                        <input type="radio" name="type" value={type} checked={values.type === type} onChange={set('type')} onBlur={blur('type')} className="sr-only" />
                        {t(type)}
                      </label>
                    ))}
                  </div>
                  <ErrorText id="type-error" msg={show('type')} />
                </fieldset>

                <div className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2">
                  <Field label={t('Name')} name="name" required value={values.name} onChange={set('name')} onBlur={blur('name')} error={show('name')} autoComplete="name" />
                  <Field label={t('Email')} name="email" type="email" required value={values.email} onChange={set('email')} onBlur={blur('email')} error={show('email')} autoComplete="email" inputMode="email" />
                  <Field label={t('Phone')} name="phone" type="tel" hint={t('Optional')} value={values.phone} onChange={set('phone')} onBlur={blur('phone')} error={show('phone')} autoComplete="tel" />
                  <Field label={t('City')} name="location" hint={t('Optional')} value={values.location} onChange={set('location')} onBlur={blur('location')} autoComplete="address-level2" />
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="caption block">{t('Message')} <span aria-hidden="true">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      value={values.message}
                      onChange={set('message')}
                      onBlur={blur('message')}
                      aria-invalid={!!show('message')}
                      aria-describedby={show('message') ? 'message-error' : 'message-hint'}
                      placeholder={t('A few lines about what you have in mind. Images and drawings can follow by email.')}
                      className="mt-2 w-full resize-y border-0 border-b border-ink/30 bg-transparent py-3 text-[1rem] placeholder:text-ink-soft/70 focus:border-ink focus:outline-none focus-visible:outline-2 aria-[invalid=true]:border-[#9a3b2a]"
                    />
                    {!show('message') && <p id="message-hint" className="caption mt-2">{t('At least 20 characters.')}</p>}
                    <ErrorText id="message-error" msg={show('message')} />
                  </div>
                </div>

                {/* Hidden from people (and from screen readers and the keyboard); robots fill it in. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="website">Leave this empty</label>
                  <input ref={trap} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>

                {status === 'failed' && (
                  <p role="alert" className="mt-8 text-[0.95rem] text-[#9a3b2a]">
                    The message could not be sent. Check your connection and try again, or email {site.email} directly.
                  </p>
                )}

                <div className="mt-12 flex flex-wrap items-center gap-6">
                  <button type="submit" disabled={status === 'sending'} className="btn btn-solid disabled:opacity-60">
                    {t(status === 'sending' ? 'Sending' : 'Send message')}
                  </button>
                  <p className="caption">{t('Fields marked * are required.')}</p>
                  {!isEmpty(values) && status !== 'sending' && (
                    <button type="button" onClick={clear} className="text-link ml-auto text-[0.9rem]">
                      {t('Clear the form')}
                    </button>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <aside className="col-span-12 lg:col-span-4 lg:col-start-9" aria-label={t('Contact details')}>
          <dl className="space-y-8">
            <div>
              <dt className="caption">{t('Portfolio')}</dt>
              {[site.pdfs.profile, site.pdfs.portfolio].map((pdf) => (
                <dd key={pdf.href} className="mt-1.5">
                  <a href={pdf.href} download className="text-link block w-fit text-[1.1rem]">{t(pdf.label)} (PDF)</a>
                  <span className="caption">{t('{n} pages', { n: pdf.pages })}, {pdf.size}</span>
                </dd>
              ))}
            </div>
            <div>
              <dt className="caption">{t('Email')}</dt>
              <dd className="mt-1.5">
                <a href={`mailto:${site.email}`} className="text-link block w-fit text-[1.1rem]">{site.email}</a>
              </dd>
            </div>
            <div>
              <dt className="caption">{t('Phone')}</dt>
              <dd className="mt-1.5">
                <a href={`tel:${site.phones[0].tel}`} className="text-link block w-fit text-[1.1rem] tabular-nums">{site.phones[0].label}</a>
                <a href={whatsappLink(work)} target="_blank" rel="noreferrer" className="text-link mt-2 inline-block text-[0.95rem]">{t('Message on WhatsApp')}</a>
              </dd>
            </div>
            <div>
              <dt className="caption">{t('Instagram')}</dt>
              <dd className="mt-1.5">
                <a href={site.instagram.href} target="_blank" rel="noreferrer" className="text-link block w-fit text-[1.1rem]">{site.instagram.handle}</a>
              </dd>
            </div>
            <div>
              <dt className="caption">{t('Address')}</dt>
              <dd className="mt-1.5 text-[1rem]">
                <address className="not-italic">
                  {site.address.lines.map((l) => <span key={l} className="block">{t(l)}</span>)}
                </address>
                <a href={site.address.map} target="_blank" rel="noreferrer" className="text-link mt-2 inline-block text-[0.9rem]">{t('Open in Maps')}</a>
                <p className="caption mt-2">{t(site.visits)}</p>
              </dd>
            </div>
            {site.representation && (
              <div>
                <dt className="caption">{t('Represented by')}</dt>
                <dd className="mt-1.5">
                  <a href={site.representation.href} target="_blank" rel="noreferrer" className="text-link text-[1.1rem]">
                    {site.representation.name}, {site.representation.city}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </section>
    </>
  )
}

function Field({ label, name, hint, error, required, ...rest }) {
  const describedBy = error ? `${name}-error` : undefined
  return (
    <div>
      <label htmlFor={name} className="caption block">
        {label} {required && <span aria-hidden="true">*</span>}
        {hint && <span className="text-ink-soft"> ({hint.toLowerCase()})</span>}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className="mt-2 w-full border-0 border-b border-ink/30 bg-transparent py-3 text-[1rem] focus:border-ink focus:outline-none focus-visible:outline-2 aria-[invalid=true]:border-[#9a3b2a]"
        {...rest}
      />
      <ErrorText id={`${name}-error`} msg={error} />
    </div>
  )
}

function ErrorText({ id, msg }) {
  if (!msg) return null
  return <p id={id} className="mt-2 text-[0.85rem] text-[#9a3b2a]"><T>{msg}</T></p>
}
