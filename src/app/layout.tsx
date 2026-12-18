import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { SITE_CONFIG } from "@/data/portfolio";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — Founder-Operator & AI Product Leader`,
    template: `%s · ${SITE_CONFIG.shortName}`,
  },
  description:
    "Portfolio of Sai Dattha Sharan I S V — Founder-Operator, AI Product & Transformation Leader, and Enterprise Technology Program Manager. Former Bosch India & Loyalty Juggernaut; builder of MyMark, Urbana, ProcureIQ, and RevOps IQ.",
  keywords: [
    "Sai Dattha Sharan",
    "AI Product Manager",
    "Founder-Operator",
    "Enterprise Technology Program Manager",
    "Bosch India",
    "Loyalty Juggernaut",
    "MyMark",
    "Urbana",
    "ProcureIQ",
    "RevOps IQ",
    "Hyderabad",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.linkedinUrl }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Founder-Operator & AI Product Leader`,
    description:
      "6 years across enterprise OEM program management (Bosch India), AI SaaS (Loyalty Juggernaut), and independent AI product building (MyMark, Urbana, ProcureIQ, RevOps IQ).",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Founder-Operator & AI Product Leader`,
    description:
      "Turning enterprise complexity into shipped AI products. Case studies across MyMark, Urbana, ProcureIQ, RevOps IQ, and MyMark ERP Ops.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    email: `mailto:${SITE_CONFIG.email}`,
    jobTitle:
      "Founder-Operator, AI Product & Transformation Leader, Enterprise Technology Program Manager",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.githubUrl, SITE_CONFIG.urbanaUrl],
    alumniOf: [
      { "@type": "Organization", name: "Bosch India" },
      { "@type": "Organization", name: "Loyalty Juggernaut" },
    ],
  };

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-accent selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-canvas"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
