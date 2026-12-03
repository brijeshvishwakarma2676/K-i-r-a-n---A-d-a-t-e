# Contact form email (EmailJS)

The contact page sends each enquiry through [EmailJS](https://www.emailjs.com) to the studio's
inbox, and then sends the person who wrote a short thank-you. The code is in
`src/utils/enquiry.js`; these are the two email templates.

| File | Sent to | When |
|---|---|---|
| `enquiry-to-studio.html` | the studio (kiranadate@gmail.com) | every enquiry |
| `auto-reply.html` | the person who wrote | right after, as its own template (or as the Auto-Reply) |

Until the keys below are set, the site sends nothing and offers the message as an email
draft instead, as before.

## Setting it up (about 10 minutes, once)

1. **Account.** Sign up at emailjs.com with the studio's Google account (kiranadate@gmail.com).
   The free plan allows 200 emails a month; each enquiry uses 2 (the enquiry and the thank-you).
2. **Email service.** Email Services → Add New Service → Gmail → connect kiranadate@gmail.com.
   Note its **Service ID**.
3. **The enquiry template.** Email Templates → Create New Template, then in the editor switch to
   the code view (`<>`) and paste all of `enquiry-to-studio.html`. Settings on the right:
   - Subject: `Enquiry: {{enquiry_type}}, from {{from_name}}`
   - To Email: `kiranadate@gmail.com`
   - From Name: `Kiran Adate website`
   - Reply To: `{{reply_to}}` (so pressing Reply answers the person directly)

   Save, and note its **Template ID**.
4. **The thank-you.** Create a second template and paste all of `auto-reply.html` the same way;
   note its **Template ID**. (Or, instead, paste it into the enquiry template's **Auto-Reply** tab:
   then leave `VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID` out in step 7, or it is sent twice.) Settings:
   - Subject: `Thank you for writing, {{first_name}}`
   - To Email: `{{reply_to}}`
   - From Name: `Kiran Adate`
   - Reply To: `kiranadate@gmail.com`
5. **Public key.** Account → General → **Public Key**.
6. **Only this site may send.** Account → Security: allow only `kiranadate.com` (and
   `www.kiranadate.com`), so the key cannot be used from anywhere else.
7. **Give the site the keys.** Vercel → the project → Settings → Environment Variables, for
   Production (and Preview if wanted):
   - `VITE_EMAILJS_SERVICE_ID` = the Service ID
   - `VITE_EMAILJS_TEMPLATE_ID` = the Template ID
   - `VITE_EMAILJS_PUBLIC_KEY` = the Public Key
   - `VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID` = the thank-you template's ID (if it is its own template)

   Choose the type **Config**, not Secret: the browser needs these values to send, and none of
   them is secret. Never add the EmailJS **Private Key**; the site does not use it.

   Then Deployments → the latest → Redeploy. The keys are read when the site is built.
8. **Test.** Send a message from kiranadate.com/contact to an address of your own: the enquiry
   should arrive at kiranadate@gmail.com and the thank-you at your address.

For a local test, put the same lines in a `.env` file (it is never committed) and run
`npm run dev`.

## What the templates receive

`from_name`, `first_name`, `reply_to` (the sender's email), `phone`, `city`, `enquiry_type`,
`message`, `work_title`, `work_url` (the work the message began on, if any), `language` (of the
site when it was sent), `page_url`, `sent_at` (India time), `studio_email`, `studio_phone`,
`site_url`. Empty optional fields arrive as "Not given". EmailJS escapes every value, so
nothing a visitor types can become a link or markup in the email.

## Robots

The form has a hidden field that people never see, and a message sent within 3 seconds of
opening the page is not sent: both mark a robot, which is told the message went. The same
message is never sent twice in a row from one visit.
