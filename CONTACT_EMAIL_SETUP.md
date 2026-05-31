# Wiring the contact form to your Gmail

The contact form (`/contact`) sends messages straight to a Gmail inbox using
[**EmailJS**](https://www.emailjs.com/) — a service that lets the browser send
email through your own provider **without a backend server**. No SMTP password
ever leaves your machine; EmailJS holds the Gmail connection for you.

> **Don't want to set anything up?** The form already works without
> configuration: if no EmailJS keys are present, clicking **send_message()**
> opens the visitor's email client with a pre-filled message to
> `panahi.projects@gmail.com`. The steps below upgrade that to a real,
> one-click, in-page send.

---

## How it works

```
Visitor fills form ──▶ EmailJS (browser SDK) ──▶ your Gmail account ──▶ inbox
       (React)            @emailjs/browser           (linked service)
```

The code lives in `src/features/contact/components/ContactForm.tsx` and reads
three public env vars. EmailJS public keys are **meant** to be used in the
browser, so `NEXT_PUBLIC_*` is correct here — just restrict the key to your
domain (Step 5) so nobody else can use your quota.

---

## Step 1 — Create an EmailJS account

1. Go to <https://www.emailjs.com/> and sign up (free tier = 200 emails/month).
2. Verify your email and log in to the dashboard.

## Step 2 — Connect Gmail as an email service

1. Dashboard → **Email Services** → **Add New Service**.
2. Choose **Gmail**.
3. Click **Connect Account** and authorize the Gmail address you want messages
   delivered to (e.g. `panahi.projects@gmail.com`). EmailJS uses Google OAuth —
   you never paste a password.
4. Give it a name and **Create Service**.
5. Copy the **Service ID** (looks like `service_xxxxxxx`).

## Step 3 — Create an email template

1. Dashboard → **Email Templates** → **Create New Template**.
2. Set the template up to receive these variables (the form sends all of them):

   | Variable      | Meaning                          |
   | ------------- | -------------------------------- |
   | `{{from_name}}` | Visitor's name                 |
   | `{{reply_to}}`  | Visitor's email (set as Reply-To) |
   | `{{email}}`     | Visitor's email (duplicate)    |
   | `{{subject}}`   | Subject line                   |
   | `{{message}}`   | The message body               |
   | `{{to_email}}`  | Your inbox (`panahi.projects@gmail.com`) |

3. A good template configuration:
   - **To Email:** `{{to_email}}`  (or hard-code your Gmail address)
   - **From Name:** `{{from_name}}`
   - **Reply To:** `{{reply_to}}`  ← lets you hit "Reply" and answer the visitor
   - **Subject:** `{{subject}}`
   - **Content:**
     ```
     You have a new message from your portfolio:

     Name:    {{from_name}}
     Email:   {{reply_to}}
     Subject: {{subject}}

     {{message}}
     ```
4. **Save** and copy the **Template ID** (looks like `template_xxxxxxx`).

## Step 4 — Get your Public Key

1. Dashboard → **Account** → **General**.
2. Copy the **Public Key** (a short alphanumeric string).

## Step 5 — Lock the key to your domain (recommended)

1. Dashboard → **Account** → **Security**.
2. Enable **Allowed Origins** and add your site's domain(s), e.g.
   `https://panahi-projects.ir` and `http://localhost:3000` for local dev.

This prevents anyone from copying your public key and burning your quota.

## Step 6 — Add the keys to the project

1. Copy `.env.example` to `.env.local` in the project root.
2. Fill in the three values:

   ```bash
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. Restart the dev server (`npm run dev`) so Next.js picks up the new env vars.

## Step 7 — Test

1. Open <http://localhost:3000/contact>.
2. Fill in the form and click **send_message()**.
3. You should see the green "Message sent!" toast, and the email should arrive
   in your Gmail inbox within a few seconds. Hit **Reply** to respond directly
   to the visitor (thanks to the Reply-To mapping).

---

## Deploying

Add the same three `NEXT_PUBLIC_EMAILJS_*` variables to your host's environment
settings:

- **Liara:** Project → **Environment Variables** (this repo deploys to Liara —
  see `liara.json`).
- **Vercel:** Project → **Settings → Environment Variables**.

Redeploy after adding them.

---

## Alternatives (if you prefer a server-side approach)

EmailJS is the lightest option and needs no backend. If you'd rather keep
credentials fully server-side, swap the `onSubmit` handler for a call to a Next.js
**Route Handler** (`src/app/api/contact/route.ts`) backed by one of:

- **Nodemailer + Gmail SMTP** — use a Gmail [App Password](https://myaccount.google.com/apppasswords)
  (requires 2-Step Verification) with `nodemailer.createTransport({ service: "gmail", auth: { user, pass } })`.
- **Resend** — `resend.emails.send({ from, to, subject, text })` with a `RESEND_API_KEY`
  (verify a domain to send from your own address).

In both cases the form would `fetch("/api/contact", { method: "POST", body })`
instead of calling the EmailJS SDK, and the secrets would be plain (non-public)
env vars. The current UI is already structured so only the submit handler needs
to change.
