import type { Metadata } from "next";
import { ArrowRight, Code2, LayoutTemplate, Workflow } from "lucide-react";
import { Contact, DirectContact } from "@/components/Sections";
import { PROJECTS, SERVICES } from "@/lib/content";

// Short, phone-first page for the Instagram bio link: what the studio does,
// proof, and a way to get in touch within a couple of taps.
export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Websites, web apps and automation for businesses in Cape Town and beyond. Tell Jogie.K Studio about your project in two minutes.",
  alternates: { canonical: "/start" },
};

const ICONS = { website: LayoutTemplate, webApp: Code2, custom: Workflow };

export default function Start() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pt-28 pb-14 sm:px-8 sm:pt-36">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-3xl">
          <p className="rise label mb-5">Websites · Web apps · Automation</p>
          <h1 className="rise font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Let&apos;s build something <span className="text-cyan">for your business.</span>
          </h1>
          <p className="rise mt-5 text-lg text-fg-2">
            Jogie.K Studio is a Cape Town software studio. Tell me what you need, in plain language, and I&apos;ll come
            back with a clear plan and quote.
          </p>
          <DirectContact className="rise mt-8" />

          <h2 className="mt-14 mb-4 font-display text-lg font-semibold">What do you need?</h2>
          <ul className="grid gap-3">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.key];
              return (
                <li key={s.key}>
                  <a
                    href="#contact"
                    data-enquiry-type={s.enquiryType}
                    className="chamfer group flex items-center gap-4 border border-line bg-card p-5 transition-colors hover:border-cyan/50"
                  >
                    <Icon className="shrink-0 text-cyan" size={24} aria-hidden />
                    <span className="flex-1">
                      <span className="block font-display font-semibold">{s.title}</span>
                      <span className="block text-sm text-fg-2">{s.short}</span>
                    </span>
                    <ArrowRight size={18} className="shrink-0 text-fg-3 transition-transform group-hover:translate-x-1 group-hover:text-cyan" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>

          <h2 className="mt-14 mb-4 font-display text-lg font-semibold">Recent builds</h2>
          <ul className="grid grid-cols-3 gap-3">
            {PROJECTS.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <a href={`/#work`} className="group block">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="aspect-[4/3] w-full border border-line object-cover object-top transition-opacity group-hover:opacity-80"
                  />
                  <span className="mt-2 block text-xs text-fg-2">{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="/" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-cyan">
            See the full website <ArrowRight size={14} aria-hidden />
          </a>
        </div>
      </section>
      <Contact index="→" />
    </>
  );
}
