import { site } from '../data/site'

/*
  Sends an enquiry from the contact page.

  Through EmailJS (emailjs.com) when its keys are set at build time (Vercel → Settings →
  Environment Variables, then redeploy):
    VITE_EMAILJS_SERVICE_ID    the email service connected to the studio's inbox
    VITE_EMAILJS_TEMPLATE_ID   the "enquiry to the studio" template (emailjs/enquiry-to-studio.html)
    VITE_EMAILJS_PUBLIC_KEY    the account's public key (Account → General)
  and, if the thank-you to the sender (emailjs/auto-reply.html) is its own template:
    VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID
  sent once the enquiry has gone. (Leave it unset if the thank-you is set up instead as the
  enquiry template's Auto-Reply in EmailJS, or the sender would get it twice.)
  None of these is secret: the browser sends the email itself, and EmailJS lets the key be used
  only from the domains listed under Account → Security. Setup: emailjs/README.md.

  Without the keys, nothing is sent and the contact page offers the message as an email draft.
  VITE_ENQUIRY_ENDPOINT (a URL that takes the form as JSON) still works in place of EmailJS.
*/
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  autoReply: import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
}
const useEmailJs = Boolean(EMAILJS.service && EMAILJS.template && EMAILJS.publicKey)

// The same message is not sent twice in a row (a double press, or Back and Send again).
const LAST = 'enquiry-last-sent'
const fingerprint = (data) => [data.email, data.type, data.message].map((s) => String(s).trim().toLowerCase()).join('|')

/*
  `meta`: { work, lang, page, startedAt, trap }. work is { title, url } when the message began on a
  work's page; startedAt is when the form was opened; trap is the form's hidden field, which people
  never see. A message sent within 3 seconds of opening the form, or with the hidden field filled
  in, is a robot's: it is dropped, and the robot is told it was sent.
*/
export async function submitEnquiry(data, meta = {}) {
  if (meta.trap || (meta.startedAt && Date.now() - meta.startedAt < 3000)) {
    await new Promise((r) => setTimeout(r, 700))
    return { sent: true }
  }
  try {
    if (sessionStorage.getItem(LAST) === fingerprint(data)) return { sent: true }
  } catch { /* no storage: send */ }

  if (useEmailJs) await sendWithEmailJs(data, meta)
  else if (import.meta.env.VITE_ENQUIRY_ENDPOINT) await sendToEndpoint(import.meta.env.VITE_ENQUIRY_ENDPOINT, data)
  else {
    await new Promise((r) => setTimeout(r, 700))
    return { sent: false }
  }
  try {
    sessionStorage.setItem(LAST, fingerprint(data))
  } catch { /* no storage */ }
  return { sent: true }
}

const LANGS = { en: 'English', hi: 'Hindi', mr: 'Marathi' }
const notGiven = 'Not given'

// What the templates receive. EmailJS escapes every {{value}} as text, so nothing a visitor
// types can become a link or markup in the studio's inbox.
export function templateParams(data, meta = {}) {
  const name = data.name.trim()
  return {
    from_name: name,
    first_name: name.split(/\s+/)[0],
    reply_to: data.email.trim(),
    phone: data.phone.trim() || notGiven,
    city: data.location.trim() || notGiven,
    enquiry_type: data.type,
    message: data.message.trim(),
    work_title: meta.work?.title || 'No particular work',
    work_url: meta.work?.url || `${site.url}/works`,
    language: LANGS[meta.lang] || 'English',
    page_url: meta.page || `${site.url}/contact`,
    sent_at: new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(new Date()) + ' IST',
    studio_email: site.email,
    studio_phone: site.phones[0].label,
    site_url: site.url,
  }
}

async function sendWithEmailJs(data, meta) {
  const params = templateParams(data, meta)
  await emailJs(EMAILJS.template, params)
  // The thank-you: the enquiry has already reached the studio, so if this one fails the visitor
  // is still told the message was sent.
  if (EMAILJS.autoReply) await emailJs(EMAILJS.autoReply, params).catch(() => {})
}

async function emailJs(template, params) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAILJS.service,
        template_id: template,
        user_id: EMAILJS.publicKey,
        template_params: params,
      }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text().catch(() => '')}`)
  } finally {
    clearTimeout(timer)
  }
}

async function sendToEndpoint(endpoint, data) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('The enquiry could not be sent.')
}

export function mailtoFor(data) {
  const subject = data.type
  const lines = [data.message, '', `Name: ${data.name}`, `Email: ${data.email}`]
  if (data.phone) lines.push(`Phone: ${data.phone}`)
  if (data.location) lines.push(`City: ${data.location}`)
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
