import type { Metadata } from "next";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Jogie.K Studio handles the details you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <article className="mx-auto max-w-2xl px-5 pt-32 pb-24 sm:px-8 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_p]:leading-relaxed [&_p]:text-fg-2 [&_li]:text-fg-2">
      <p className="label mb-4">Privacy</p>
      <h1 className="font-display text-4xl font-bold tracking-tight">Privacy notice</h1>
      <p className="mt-6">
        This notice explains what happens to information you share through the {site.name} website, in line with South
        Africa&apos;s Protection of Personal Information Act (POPIA).
      </p>

      <h2>What is collected</h2>
      <p>
        When you send an enquiry, the details you type into the form: your name, business name, email address, WhatsApp
        number (if given), project type, budget range, timeframe and project description.
      </p>

      <h2>Why</h2>
      <p>Only to reply to your enquiry and, if you choose to go ahead, to plan and quote your project. Your details are never sold or used for unrelated marketing.</p>

      <h2>Services involved</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>The site is hosted on Cloudflare.</li>
        <li>Cloudflare Turnstile checks that a form submission comes from a person, not a bot.</li>
        <li>Your enquiry is delivered by email using Resend.</li>
        <li>Visits may be counted with Cloudflare Web Analytics, which does not use cookies or track you across sites.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the information you sent at any time
        {site.contact.email ? (
          <>
            {" "}by emailing <a className="text-cyan underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </>
        ) : null}
        .
      </p>
    </article>
  );
}
