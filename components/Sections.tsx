import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageCircle,
  Workflow,
} from "lucide-react";
import type { CSSProperties } from "react";
import { site, whatsappLink } from "@/site.config";
import { AUDIENCES, FIT_GUIDE, PRICE_FACTORS, PROCESS, PROJECTS, SERVICES } from "@/lib/content";
import EnquiryForm from "./EnquiryForm";
import { Button, GithubIcon, InstagramIcon, Logo, Section, SectionHeader } from "./ui";

const SERVICE_ICONS = { website: LayoutTemplate, webApp: Code2, custom: Workflow };

/* ---------------------------------------------------------------- Hero */

export function Hero() {
  const shots = PROJECTS.slice(0, 3);
  return (
    <section className="relative overflow-hidden px-5 pt-32 pb-20 sm:px-8 lg:pt-40 lg:pb-28">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-cyan/10 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="rise label mb-6 flex items-center gap-3" style={{ "--d": "0.05s" } as CSSProperties}>
            <span className="h-px w-8 bg-cyan" />
            Software studio · Cape Town
          </p>
          <h1
            className="rise font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl"
            style={{ "--d": "0.15s" } as CSSProperties}
          >
            Your business deserves more than <span className="text-cyan">just a website.</span>
          </h1>
          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-fg-2 sm:text-xl"
            style={{ "--d": "0.3s" } as CSSProperties}
          >
            Jogie.K Studio designs and develops modern websites and custom digital solutions that help businesses
            establish their online presence, streamline operations and grow.
          </p>
          <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ "--d": "0.45s" } as CSSProperties}>
            <Button href="#contact">
              Start a Project
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Button>
            <Button href="#work" variant="ghost">
              Explore Our Work
            </Button>
          </div>
          <ul
            className="rise mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs tracking-wider text-fg-3"
            style={{ "--d": "0.6s" } as CSSProperties}
          >
            <li>Websites</li>
            <li aria-hidden>/</li>
            <li>Web applications</li>
            <li aria-hidden>/</li>
            <li>Automation & AI</li>
          </ul>
        </div>

        {/* Real project previews in a browser frame, plus the process as a "build" card */}
        <div className="rise relative" style={{ "--d": "0.35s" } as CSSProperties}>
          <div className="chamfer-lg border border-line bg-card shadow-[0_30px_80px_rgb(0_0_0/0.5)]">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-fg-3/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-fg-3/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-fg-3/50" />
              <span className="ml-3 font-mono text-[0.7rem] text-fg-3">recent builds</span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              {shots.map((p, i) => (
                <img
                  key={p.slug}
                  src={p.image}
                  alt={i === 0 ? p.imageAlt : ""}
                  width={1280}
                  height={800}
                  fetchPriority={i === 0 ? "high" : "low"}
                  className="hero-shot absolute inset-0 h-full w-full object-cover object-top"
                  style={{ "--i": i } as CSSProperties}
                />
              ))}
            </div>
          </div>
          <div className="chamfer absolute -bottom-10 -left-4 hidden w-60 sm:block border border-line bg-elevated/95 p-5 backdrop-blur sm:-left-10 sm:w-64">
            <p className="mb-3 font-mono text-[0.7rem] text-fg-3">// your-project</p>
            <ol className="space-y-2 text-sm">
              {PROCESS.map((s, i) => (
                <li key={s.title} className="flex items-center gap-3">
                  <span
                    className={`grid h-4 w-4 place-items-center border ${
                      i < 3 ? "border-teal bg-teal/15 text-teal" : i === 3 ? "border-cyan text-cyan" : "border-line"
                    }`}
                  >
                    {i < 3 && <Check size={10} strokeWidth={3} aria-hidden />}
                    {i === 3 && <span className="h-1.5 w-1.5 animate-pulse bg-cyan" />}
                  </span>
                  <span className={i < 4 ? "text-fg" : "text-fg-3"}>{s.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Audiences */

export function Audiences() {
  return (
    <Section id="who" className="border-t border-line">
      <SectionHeader index="01" label="Who it's for" title="You don't need to be technical. You just need an idea.">
        Most clients arrive with a problem, not a specification. I&apos;ll translate it into something that works and
        explain every step in plain language.
      </SectionHeader>
      <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {AUDIENCES.map((a, i) => (
          <li key={a.title} className="reveal bg-ink p-6 transition-colors hover:bg-ink-2 sm:p-7">
            <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-display text-lg font-semibold">{a.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-2">{a.text}</p>
          </li>
        ))}
        <li className="reveal flex flex-col justify-between bg-cyan/5 p-6 sm:p-7">
          <p className="font-display text-lg font-semibold">Not on the list?</p>
          <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan">
            Tell me what you need <ArrowRight size={14} aria-hidden />
          </a>
        </li>
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------ Services */

export function Services() {
  return (
    <Section id="services" className="bg-ink-2">
      <SectionHeader index="02" label="Services" title="Three ways I can help your business.">
        Every project is scoped around what your business needs right now, with room to grow later.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {SERVICES.map((s) => {
          const Icon = SERVICE_ICONS[s.key];
          return (
            <article key={s.key} className="reveal chamfer-lg flex flex-col border border-line bg-card p-7 sm:p-8">
              <Icon className="text-cyan" size={28} aria-hidden />
              <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 text-fg-2">{s.short}</p>

              <p className="label mt-8 mb-2 !text-fg-3">The problem</p>
              <p className="text-sm leading-relaxed text-fg-2">{s.problem}</p>

              <p className="label mt-8 mb-3 !text-fg-3">What you can get</p>
              <ul className="space-y-2.5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-line pt-5 text-sm text-fg-3">
                <span className="text-fg-2">For example:</span> {s.examples}
              </p>
              <a
                href="#contact"
                data-enquiry-type={s.enquiryType}
                className="mt-6 inline-flex items-center gap-2 pt-2 font-display text-sm font-semibold text-cyan hover:text-teal"
              >
                Enquire about this service
                <ArrowRight size={14} aria-hidden />
              </a>
            </article>
          );
        })}
      </div>

      <div className="reveal mt-16 border border-line p-6 sm:p-8">
        <h3 className="font-display text-xl font-semibold">Not sure which one you need?</h3>
        <dl className="mt-6 divide-y divide-line">
          {FIT_GUIDE.map((f) => (
            <div key={f.need} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <dt className="text-fg-2">&ldquo;{f.need}&rdquo;</dt>
              <dd className="flex items-center gap-2 font-medium text-cyan">
                <ArrowRight size={14} aria-hidden /> {f.service}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-fg-3">Still unsure? Choose &ldquo;Not sure yet&rdquo; on the form and we&apos;ll work it out together.</p>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Work */

export function Work({ limit }: { limit?: number }) {
  const projects = limit ? PROJECTS.slice(0, limit) : PROJECTS;
  return (
    <Section id="work">
      <SectionHeader index="03" label="Work" title="Things I've designed and built.">
        These are independent, hackathon and prototype projects, not commissioned client work. Each one is live and
        open source, so you can try it yourself.
      </SectionHeader>

      <div className="space-y-20 md:space-y-28">
        {projects.map((p, i) => (
          <article key={p.slug} className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <a
              href={p.live ?? p.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`group chamfer-lg block overflow-hidden border border-line bg-card lg:col-span-7 ${
                i % 2 ? "lg:order-2" : ""
              }`}
              aria-label={`Open ${p.name}`}
            >
              <img
                src={p.image}
                alt={p.imageAlt}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </a>
            <div className="lg:col-span-5">
              <p className="mb-4 flex flex-wrap items-center gap-3">
                <span className="border border-cyan/30 bg-cyan/5 px-2.5 py-1 font-mono text-[0.7rem] tracking-wider text-cyan uppercase">
                  {p.kind}
                </span>
                <span className="font-mono text-xs text-fg-3">{String(i + 1).padStart(2, "0")}</span>
              </p>
              <h3 className="font-display text-3xl font-bold">{p.name}</h3>
              <p className="mt-4 leading-relaxed text-fg-2">{p.summary}</p>
              <p className="mt-5 text-sm leading-relaxed">
                <span className="text-fg-3">Problem: </span>
                {p.problem}
              </p>
              <p className="mt-2 text-sm">
                <span className="text-fg-3">Useful for your business if you need: </span>
                {p.relevance}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tech.map((t) => (
                  <li key={t} className="border border-line px-2.5 py-1 font-mono text-xs text-fg-2">
                    {t}
                  </li>
                ))}
              </ul>
              {p.note && <p className="mt-4 text-xs text-fg-3">{p.note}</p>}
              <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-cyan hover:text-teal">
                    Live app <ArrowUpRight size={15} aria-hidden />
                  </a>
                )}
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-fg-2 hover:text-fg">
                  <GithubIcon size={15} /> Source code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="reveal mt-20 text-center text-fg-2">
        More projects on{" "}
        <a href={site.social.github} className="text-cyan underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{" "}
        and my{" "}
        <a href={site.social.portfolio} className="text-cyan underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
          developer portfolio
        </a>
        .
      </p>
    </Section>
  );
}

/* ------------------------------------------------------------- Process */

export function Process() {
  return (
    <Section id="process" className="bg-ink-2">
      <SectionHeader index="04" label="How it works" title="A clear process, from first chat to launch.">
        You always know what&apos;s happening, what&apos;s next and what I need from you.
      </SectionHeader>
      <ol className="grid gap-px border border-line bg-line md:grid-cols-5">
        {PROCESS.map((s, i) => (
          <li key={s.title} className="reveal flex flex-col bg-ink-2 p-6 lg:p-7">
            <span className="font-display text-5xl font-bold text-cyan/25">{i + 1}</span>
            <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-fg-2">{s.text}</p>
            <p className="mt-auto flex gap-2 border-t border-line pt-4 text-sm text-fg">
              <ArrowRight size={14} className="mt-1 shrink-0 text-cyan" aria-hidden />
              {s.you}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------- Pricing */

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHeader index="05" label="Pricing" title="Honest quotes, based on what you actually need.">
        Every business is different, so every project is quoted individually. Send a few details and you&apos;ll get a
        written quote that explains exactly what&apos;s included.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {SERVICES.map((s) => {
          const price = site.pricing[s.key].startingFrom;
          return (
            <div key={s.key} className="reveal chamfer-lg flex flex-col border border-line bg-card p-7">
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-6 font-display text-3xl font-bold">
                {price ? (
                  <>
                    <span className="mr-2 align-middle font-sans text-sm font-normal text-fg-2">from</span>
                    {price}
                  </>
                ) : (
                  "Custom quote"
                )}
              </p>
              <p className="mt-2 text-sm text-fg-3">{price ? "Final price depends on scope." : "Priced after a short discovery chat."}</p>
              <ul className="mt-6 mb-8 space-y-2 text-sm text-fg-2">
                {s.deliverables.slice(0, 3).map((d) => (
                  <li key={d} className="flex gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
              <Button href="#contact" variant="ghost" data-enquiry-type={s.enquiryType} className="mt-auto">
                Request a quote
              </Button>
            </div>
          );
        })}
      </div>

      <div className="reveal mt-16">
        <h3 className="font-display text-xl font-semibold">What affects the price</h3>
        <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRICE_FACTORS.map((f) => (
            <div key={f.title} className="border-l-2 border-cyan/40 pl-4">
              <dt className="font-medium">{f.title}</dt>
              <dd className="mt-1 text-sm text-fg-2">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------- About */

export function About() {
  return (
    <Section id="about" className="bg-ink-2">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="reveal chamfer-lg relative mx-auto max-w-sm overflow-hidden border border-line lg:mx-0">
          <img
            src="/kavier.webp"
            alt="Kavier Jogie, founder of Jogie.K Studio"
            width={640}
            height={800}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="reveal">
          <p className="label mb-4">
            <span className="text-fg-3">06 /</span> About
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            An independent studio, built by a developer you can talk to.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-fg-2">
            <p>
              Jogie.K Studio is the software development practice of Kavier Jogie, based in Cape Town, South Africa. It
              focuses on practical, modern digital solutions that solve real business problems, not technology for its
              own sake.
            </p>
            <p>
              When you work with the studio, you work directly with the person designing and building your project. No
              account managers and no hand-offs, just clear communication from the first chat to launch.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 text-cyan" aria-hidden />Cape Town, working with clients anywhere</li>
            <li className="flex gap-3"><Check size={16} className="mt-0.5 text-cyan" aria-hidden />BSc Honours, Computer Science</li>
            <li className="flex gap-3"><Check size={16} className="mt-0.5 text-cyan" aria-hidden />Next.js, React, TypeScript & Supabase</li>
            <li className="flex gap-3"><Check size={16} className="mt-0.5 text-cyan" aria-hidden />AI integration & automation</li>
          </ul>
          <a
            href={site.social.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-medium text-cyan hover:text-teal"
          >
            Read more on my developer portfolio <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- Contact */

export function DirectContact({ className = "" }: { className?: string }) {
  const wa = whatsappLink();
  return (
    <div className={`flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row ${className}`}>
      {wa && (
        <Button href={wa} variant="whatsapp" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} aria-hidden /> Chat on WhatsApp
        </Button>
      )}
      {site.contact.email && (
        <Button href={`mailto:${site.contact.email}`} variant="ghost">
          <Mail size={18} aria-hidden /> Email the studio
        </Button>
      )}
    </div>
  );
}

export function Contact({ index = "07" }: { index?: string }) {
  return (
    <Section id="contact" className="border-t border-line">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <p className="label mb-4">
            <span className="text-fg-3">{index} /</span> Start a project
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Tell me about your idea.
          </h2>
          <p className="mt-5 text-lg text-fg-2">
            Fill in the form, or message directly if that&apos;s easier. Rough ideas are welcome.
          </p>
          <ol className="mt-10 space-y-6">
            {[
              ["Send your enquiry", "A few details about your business and what you need."],
              ["Get a reply", "I'll respond with questions or suggest a short call."],
              ["Receive a quote", "A clear, written scope and price. No obligation."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center border border-cyan/40 font-mono text-sm text-cyan">{i + 1}</span>
                <div>
                  <p className="font-medium">{t}</p>
                  <p className="text-sm text-fg-2">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <DirectContact className="mt-10" />
        </div>
        <div className="chamfer-lg border border-line bg-card/80 p-6 backdrop-blur sm:p-10">
          <EnquiryForm siteKey={site.turnstileSiteKey} email={site.contact.email} whatsapp={site.contact.whatsapp} />
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- Footer */

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-fg-2">{site.tagline}</p>
          <p className="mt-2 text-sm text-fg-3">{site.location} · Serving clients locally and internationally.</p>
        </div>
        <nav aria-label="Footer">
          <p className="label mb-4 !text-fg-3">Explore</p>
          <ul className="space-y-2 text-sm text-fg-2">
            {[["Services", "/#services"], ["Work", "/#work"], ["Process", "/#process"], ["Pricing", "/#pricing"], ["Start a project", "/#contact"]].map(([l, h]) => (
              <li key={h}><a href={h} className="hover:text-cyan">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label mb-4 !text-fg-3">Connect</p>
          <ul className="space-y-2 text-sm text-fg-2">
            {site.contact.email && (
              <li><a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 hover:text-cyan"><Mail size={14} aria-hidden />{site.contact.email}</a></li>
            )}
            {whatsappLink() && (
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan"><MessageCircle size={14} aria-hidden />WhatsApp</a></li>
            )}
            {site.social.instagram && (
              <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan"><InstagramIcon size={14} />Instagram</a></li>
            )}
            <li><a href={site.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan"><GithubIcon size={14} />GitHub</a></li>
            <li><a href={site.social.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan"><ArrowUpRight size={14} aria-hidden />Developer portfolio</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-line pt-6 text-xs text-fg-3 sm:flex-row sm:justify-between">
        <p>© {year} {site.name}. All rights reserved.</p>
        <a href="/privacy" className="hover:text-fg-2">Privacy notice</a>
      </div>
    </footer>
  );
}

/** Floating WhatsApp button on small screens, the fastest path from Instagram. */
export function WhatsAppFab() {
  const wa = whatsappLink();
  if (!wa) return null;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-ink shadow-[0_10px_30px_rgb(0_0_0/0.4)] transition-transform hover:scale-105 md:right-6 md:bottom-6"
    >
      <MessageCircle size={26} aria-hidden />
    </a>
  );
}
