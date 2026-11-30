import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import { Footer, WhatsAppFab } from "@/components/Sections";
import { getOrigin } from "@/lib/origin";
import { site } from "@/site.config";
import "./globals.css";

const description =
  "Jogie.K Studio is a Cape Town software development studio building websites, web applications and custom software for small businesses, startups and professionals in South Africa and beyond.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(await getOrigin()),
    title: {
      default: "Jogie.K Studio | Website & Software Developer in Cape Town",
      template: "%s | Jogie.K Studio",
    },
    description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_ZA",
      title: "Jogie.K Studio | Digital solutions built around your business",
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Jogie.K Studio — websites and custom software, Cape Town" }],
    },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
    icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
  };
}

export const viewport: Viewport = { themeColor: "#080B12", colorScheme: "dark" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const origin = await getOrigin();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${origin}/#studio`,
    name: site.name,
    slogan: site.tagline,
    description,
    url: origin,
    image: `${origin}/og.png`,
    logo: `${origin}/brand/jogiek-mark.png`,
    ...(site.contact.email && { email: site.contact.email }),
    ...(site.contact.whatsapp && { telephone: `+${site.contact.whatsapp}` }),
    founder: { "@type": "Person", name: "Kavier Jogie", url: site.social.portfolio },
    address: { "@type": "PostalAddress", addressLocality: "Cape Town", addressRegion: "Western Cape", addressCountry: "ZA" },
    areaServed: [
      { "@type": "City", name: "Cape Town" },
      { "@type": "Country", name: "South Africa" },
      "Worldwide",
    ],
    knowsAbout: ["Website development", "Web application development", "Custom software", "Workflow automation", "AI integration"],
    sameAs: [site.social.github, site.social.portfolio, site.social.instagram].filter(Boolean),
  };

  return (
    <html lang="en-ZA">
      <body>
        <a href="#main" className="sr-only z-[60] bg-cyan px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {site.cloudflareAnalyticsToken && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: site.cloudflareAnalyticsToken })}
          />
        )}
      </body>
    </html>
  );
}
