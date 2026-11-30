// ============================================================
// JOGIE.K STUDIO — SITE CONFIGURATION
// Edit this one file to change contact details, prices and links.
// Secrets (API keys) do NOT go here. See README → "Secrets".
// ============================================================

export const site = {
  name: "Jogie.K Studio",
  tagline: "Digital solutions built around your business.",
  location: "Cape Town, South Africa",

  // Your live address, e.g. "https://jogiek.studio". Used for canonical
  // URLs, the sitemap and social previews. Leave empty until you have a
  // domain: the site then uses whatever address it is visited on.
  url: "",

  contact: {
    // Shown on the site and used for the "Email" buttons.
    email: "jogiekstudio@gmail.com",
    // International format, digits only, no "+" or spaces, e.g. "27821234567".
    // Leave empty to hide every WhatsApp button.
    whatsapp: "27633787426",
    whatsappMessage: "Hi Jogie.K Studio, I'd like to chat about a project.",
  },

  social: {
    instagram: "", // full URL, e.g. "https://instagram.com/jogiek.studio"
    github: "https://github.com/kavierjogie",
    portfolio: "https://kavierjogie.vercel.app/",
  },

  // Cloudflare Turnstile SITE key (public). The SECRET key is a Worker secret.
  // Empty = Cloudflare's test key, which only works with the test secret.
  turnstileSiteKey: "0x4AAAAAAGZmEiFWZKY-kQVN",

  // Cloudflare Web Analytics token (public). Leave empty if you turned on
  // automatic setup in the Cloudflare dashboard, or don't want analytics.
  cloudflareAnalyticsToken: "fe304c7e35054da5a955d81c234658f9",

  // Starting prices per service. null = "Custom quote".
  // Example: startingFrom: "R6,500"
  pricing: {
    website: { startingFrom: null as string | null },
    webApp: { startingFrom: null as string | null },
    custom: { startingFrom: null as string | null },
  },
};

export const whatsappLink = (text = site.contact.whatsappMessage) =>
  site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`
    : "";
