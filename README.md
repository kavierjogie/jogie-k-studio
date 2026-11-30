# Jogie.K Studio

The business website for **Jogie.K Studio**, a software development studio in Cape Town. It's built with Next.js (App Router), React, TypeScript and Tailwind CSS, and runs on **Cloudflare Workers** through [vinext](https://github.com/cloudflare/vinext). Cloudflare recommends vinext for running Next.js on Workers.

- `/`: the full site (hero, who it's for, services, work, process, pricing, about, contact)
- `/start`: a short page for phones, made for your **Instagram bio link**
- `/privacy`: a POPIA privacy notice for the enquiry form
- `/api/enquiry`: the enquiry form endpoint (checks every field on the server, uses Turnstile spam protection, sends email through Resend)
- `/sitemap.xml`, `/robots.txt`, Open Graph image, JSON-LD (`ProfessionalService`)

---

## 1. Things to edit before launch

Everything you change regularly lives in **`site.config.ts`**:

| Setting | What to put |
|---|---|
| `contact.whatsapp` | Your WhatsApp number in international format, digits only (e.g. `27821234567`). **Every WhatsApp button stays hidden until you fill this in.** |
| `contact.email` | The email address shown on the site |
| `social.instagram` | Your Instagram profile URL |
| `url` | Your domain once you have one (e.g. `https://jogiek.studio`). Until then the site uses whatever address it's visited on. |
| `turnstileSiteKey` | Turnstile **site** key (step 4) |
| `cloudflareAnalyticsToken` | Optional (step 6) |
| `pricing.*.startingFrom` | e.g. `"R6,500"`. Leave as `null` to show "Custom quote". |

Page text lives in `lib/content.ts`. Form options (project types, budget ranges, timeframes) live in `lib/enquiry.ts`.

You can edit these files straight on GitHub: open the file → pencil icon → **Commit changes**. Cloudflare redeploys the site by itself.

---

## 2. Put the code on GitHub (GUI)

1. On github.com, click **New repository**, name it `jogiek-studio` and create it **empty** (no README).
2. Open **GitHub Desktop** → **File → Add local repository** → choose this folder. It's already a Git repository.
3. Click **Publish repository**.

---

## 3. Deploy on Cloudflare (dashboard)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → connect GitHub → pick `jogiek-studio`.
2. In the build settings:
   - **Project / Worker name:** `www` (it must match `name` in `cloudflare.config.ts`)
   - **Build command:** leave **empty**
   - **Deploy command:** `npm run deploy`
3. Click **Deploy**. You'll get an address like `www.<your-subdomain>.workers.dev` (live: https://www.jogiek.workers.dev).

The site works straight away. The form shows "isn't connected yet" and offers email instead until you finish step 4.

---

## 4. Connect the enquiry form

**Turnstile (spam protection)**
1. Dashboard → **Turnstile** → **Add widget**. Name it, add your hostname(s) (your `workers.dev` address and later your domain), and choose **Managed** mode.
2. Copy the **Site key** into `turnstileSiteKey` in `site.config.ts`.
3. Keep the **Secret key** for the next step.

**Resend (delivers the email)**
1. Sign up at [resend.com](https://resend.com) → **API Keys** → **Create API key**.
2. Without your own domain, Resend can only send to the email address you signed up with. Once you have a domain, verify it under **Domains** and set `RESEND_FROM`.

**Add the secrets:** Worker → **Settings** → **Variables and Secrets** → **Add**, choose type **Secret** for each:

| Name | Value |
|---|---|
| `TURNSTILE_SECRET_KEY` | Turnstile secret key |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Where enquiries should arrive |
| `RESEND_FROM` | *(optional)* `Jogie.K Studio <hello@yourdomain.com>` |

Secrets stay in place across deploys. Submit a test enquiry to check everything works. Replies go straight to the customer, because the email's reply-to is their address.

---

## 5. Custom domain, DNS and HTTPS

1. Add your domain to Cloudflare (**Add a domain**) and change the nameservers at your registrar to the ones Cloudflare gives you. This sets up **Cloudflare DNS**.
2. Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → enter your domain. Cloudflare creates the DNS record and an **SSL/TLS certificate** for you.
3. Set `url` in `site.config.ts` to the new address, and add the domain to your Turnstile widget's hostnames.

## 6. Analytics

Dashboard → **Analytics & Logs → Web Analytics** → **Add a site**. With your domain on Cloudflare, you can turn on automatic setup and you're done. Otherwise, copy the token into `cloudflareAnalyticsToken`. Web Analytics doesn't use cookies.

---

## Local development

```bash
npm install
cp .dev.vars.example .dev.vars   # test Turnstile secret is pre-filled
npm run dev                      # http://localhost:5173
npm test                         # enquiry validation tests
npm run typecheck
npm run build
```

Secrets are declared in `cloudflare.config.ts` **for development only**, so the first deploy from the dashboard works before any secrets exist. In production, the Worker reads the secrets you add in the dashboard.

## Brand assets

`public/brand/` has the KJ monogram (`jogiek-mark.svg/.png`), the horizontal logo (`jogiek-studio-logo.svg`) and a 1080×1080 Instagram profile image. `public/og.png` is the link preview image.

## Notes

- Projects are labelled honestly (independent, hackathon, prototype). To add client work later, add an entry to `PROJECTS` in `lib/content.ts` with `kind: "Client project"`.
- The design follows the Jogie.K portfolio: the same colours, Syne / DM Sans / Fira Code fonts, chamfered corners and KJ monogram. Fonts are self-hosted, so the site makes no Google Fonts requests.
