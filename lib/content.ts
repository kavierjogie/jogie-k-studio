// Site copy that isn't contact config. Edit freely.

export type ServiceKey = "website" | "webApp" | "custom";

export const SERVICES: {
  key: ServiceKey;
  title: string;
  short: string;
  problem: string;
  deliverables: string[];
  examples: string;
  enquiryType: string;
}[] = [
  {
    key: "website",
    title: "Website Development",
    short: "Fast, mobile-first websites that explain what you do and turn visitors into enquiries.",
    problem:
      "Customers search for you, find nothing (or an outdated page) and choose someone else. Your Instagram gets attention but has nowhere to send people.",
    deliverables: [
      "Business, portfolio and landing-page websites",
      "Restaurant and hospitality sites with menus and booking links",
      "Redesigns of outdated or hard-to-use websites",
      "Small online stores, where they suit the business",
      "Contact forms, WhatsApp buttons and Google-friendly SEO basics",
    ],
    examples: "A café menu site · a consultant's one-page portfolio · a launch page for a new product",
    enquiryType: "Business website",
  },
  {
    key: "webApp",
    title: "Web Application Development",
    short: "Custom systems your customers or team log into, built around how you actually work.",
    problem:
      "Bookings live in WhatsApp chats, orders in a notebook and reports in a spreadsheet that one person understands. Off-the-shelf software almost fits, but not quite.",
    deliverables: [
      "Booking and appointment systems",
      "Customer portals and member areas",
      "Business management and admin systems",
      "Dashboards and reporting tools",
      "Internal tools with user accounts and roles",
    ],
    examples: "A salon booking system · a client portal for a small firm · a stock dashboard for a shop",
    enquiryType: "Web application",
  },
  {
    key: "custom",
    title: "Custom Software Solutions",
    short: "Automation, integrations and AI features that remove repetitive work.",
    problem:
      "Your team copies data between systems by hand, answers the same questions every day, or can't get the tools you already pay for to talk to each other.",
    deliverables: [
      "Workflow automation for repetitive admin",
      "API integrations between the tools you already use",
      "Database-driven applications",
      "AI-powered features, such as summaries, assistants and smart search",
      "Solutions scoped to a specific business requirement",
    ],
    examples: "Sending form submissions straight into a spreadsheet · an AI assistant that drafts replies",
    enquiryType: "Internal tool or automation",
  },
];

export const FIT_GUIDE = [
  { need: "People should find my business online and contact me", service: "Website Development" },
  { need: "Customers need to book, order or log in", service: "Web Application Development" },
  { need: "My team wastes hours on manual, repetitive work", service: "Custom Software Solutions" },
];

export const AUDIENCES = [
  { title: "Small & medium businesses", text: "A professional presence that earns trust before the first call." },
  { title: "Local Cape Town businesses", text: "Work with a developer based right here in Cape Town." },
  { title: "Startups & entrepreneurs", text: "Get an idea in front of real users without overbuilding." },
  { title: "Restaurants & cafés", text: "Menus, hours, location and bookings that work on a phone." },
  { title: "Personal brands", text: "A home for your work that isn't limited by a social feed." },
  { title: "Outdated websites", text: "Modernise a slow or broken site without losing what works." },
  { title: "Teams with manual processes", text: "Internal tools and automation that give time back." },
];

export type ProjectKind = "Independent project" | "Hackathon project" | "Prototype" | "Academic project" | "Client project";

export const PROJECTS: {
  slug: string;
  name: string;
  kind: ProjectKind;
  note?: string;
  summary: string;
  problem: string;
  relevance: string;
  tech: string[];
  live?: string;
  github: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    slug: "safe-arrival",
    name: "Safe Arrival CPT",
    kind: "Hackathon project",
    note: "Team build for Cape Town Tourism's Safer and Smarter Tourism challenge. Fictional demo data.",
    summary:
      "A WhatsApp-first transport and safety platform for tourists arriving in Cape Town, with hotel, driver and admin dashboards.",
    problem:
      "Visitors at the airport can't easily tell a real driver from an impersonator, or know what they should pay.",
    relevance: "Booking flows · role-based dashboards · real-time updates",
    tech: ["React", "Vite", "Supabase", "Realtime", "Tailwind CSS"],
    live: "https://safearrival-one.vercel.app/",
    github: "https://github.com/kavierjogie/safe-arrivalV2",
    image: "/work/safe-arrival.webp",
    imageAlt: "Safe Arrival CPT home page showing a WhatsApp-style driver verification message",
  },
  {
    slug: "watchtrack",
    name: "WatchTrack",
    kind: "Independent project",
    summary:
      "An offline-first tracker for anime, TV and movies that always knows the next episode to watch. Installable, no account needed.",
    problem: "Keeping track of where you are across dozens of shows usually ends up in a messy notes app.",
    relevance: "Offline-first apps · installable PWA · third-party API integration",
    tech: ["React 19", "TypeScript", "IndexedDB", "PWA", "Tailwind CSS"],
    live: "https://watchtrack-eta.vercel.app/",
    github: "https://github.com/kavierjogie/watchtrack",
    image: "/work/watchtrack.webp",
    imageAlt: "WatchTrack home screen with sidebar navigation and add-title actions",
  },
  {
    slug: "smart-pantry",
    name: "Smart Pantry",
    kind: "Independent project",
    summary:
      "A pantry manager that tracks stock and expiry dates, suggests recipes from what you already have, and includes an AI food assistant.",
    problem: "Households waste food they forgot they had and struggle to plan meals around it.",
    relevance: "Dashboards · user accounts · AI assistant · demo mode",
    tech: ["Next.js", "TypeScript", "Supabase", "Groq AI", "Recharts"],
    live: "https://smart-pantry-kohl.vercel.app/",
    github: "https://github.com/kavierjogie/smart-pantry",
    image: "/work/smart-pantry.webp",
    imageAlt: "Smart Pantry dashboard with pantry, low-stock, expiry and shopping-list counts",
  },
  {
    slug: "hospital-feedback",
    name: "Hospital Feedback System",
    kind: "Prototype",
    note: "Concept prototype. Not commissioned by or affiliated with the Western Cape Department of Health.",
    summary:
      "A patient feedback platform with AI sentiment analysis, facility dashboards and automated PDF reports.",
    problem: "Patient feedback is collected on paper and rarely turned into something managers can act on.",
    relevance: "Secure data handling · admin reporting · AI analysis",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Groq AI"],
    live: "https://wc-hospital-feedback.vercel.app/",
    github: "https://github.com/kavierjogie/wc-hospital-feedback",
    image: "/work/hospital-feedback.webp",
    imageAlt: "Hospital feedback landing page with a sentiment and wait-time analytics preview",
  },
  {
    slug: "fanout",
    name: "Fanout",
    kind: "Independent project",
    summary:
      "Turns one idea into ready-to-post content for LinkedIn, Instagram, TikTok, X and blogs, with a prompt library and content calendar.",
    problem: "Writing the same message separately for every platform eats hours every week.",
    relevance: "AI integration · content workflows · secure server-side API calls",
    tech: ["React", "TypeScript", "Vite", "Groq AI", "Serverless functions"],
    live: "https://fanout-studio.vercel.app/",
    github: "https://github.com/kavierjogie/fanout-studio",
    image: "/work/fanout.webp",
    imageAlt: "Fanout dashboard: create once, publish everywhere, with platform connections",
  },
];

export const PROCESS = [
  {
    title: "Discovery",
    text: "A conversation about your business, your customers and what's not working. No technical knowledge needed.",
    you: "You share the idea, in your own words.",
  },
  {
    title: "Planning",
    text: "Together we agree on the scope, the features that matter first, and a realistic plan and quote.",
    you: "You get a clear written scope before any work starts.",
  },
  {
    title: "Design",
    text: "The look, layout and user experience, shaped around your brand and the people who'll use it.",
    you: "You review the design and request changes.",
  },
  {
    title: "Development",
    text: "I build, test and refine the solution, sharing progress so there are no surprises at the end.",
    you: "You try a working preview before launch.",
  },
  {
    title: "Launch & Support",
    text: "Your project goes live on your domain. We discuss what ongoing support, if any, makes sense for you.",
    you: "You get a live product and a handover.",
  },
];

export const PRICE_FACTORS = [
  { title: "Complexity", text: "A brochure site and a booking system are very different builds." },
  { title: "Number of pages", text: "More pages and content means more design and build time." },
  { title: "Functionality", text: "Logins, payments, bookings and dashboards each add scope." },
  { title: "Integrations", text: "Connecting to payment, email, calendar or other systems." },
  { title: "Design requirements", text: "Working from your existing brand, or creating a new look." },
  { title: "Maintenance", text: "Whether you need ongoing updates and support after launch." },
];
