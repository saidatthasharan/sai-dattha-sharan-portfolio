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
    default: `${SITE_CONFIG.shortName} | Product Manager, AI Product Builder & Enterprise SaaS`,
    template: `%s · ${SITE_CONFIG.shortName}`,
  },
  description:
    "Executive product portfolio of Sai Dattha Sharan I S V — Product Manager, AI Product Builder, Founder-Operator & Technical Program Manager. Former Bosch India Assistant Manager, Loyalty Juggernaut Senior Product Specialist, and founder of MyMark & Urbana.",
  keywords: [
    "Sai Dattha Sharan",
    "Product Manager",
    "AI Product Builder",
    "B2B SaaS",
    "Technical Program Manager",
    "Bosch India",
    "Loyalty Juggernaut",
    "Urbana",
    "ProcureIQ",
    "RevOps IQ",
    "MyMark ERP Ops",
    "Hyderabad",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.linkedinUrl }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.shortName} | Product Manager, AI Product Builder & Enterprise SaaS`,
    description:
      "From managing ₹100–500 Cr OEM engineering programs at Bosch India to building AI-enabled B2B SaaS products across Urbana, ProcureIQ, RevOps IQ, and MyMark.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.shortName} | Product Manager & AI Product Builder`,
    description:
      "I turn complex business problems into products that work. Case studies across Bosch India, Urbana, ProcureIQ, MyMark ERP Ops, RevOps IQ, and MyMark AI LMS.",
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
    jobTitle: SITE_CONFIG.primaryPositioning,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.githubUrl, SITE_CONFIG.urbanaUrl],
    alumniOf: [
      { "@type": "Organization", name: "Bosch India" },
      { "@type": "Organization", name: "Loyalty Juggernaut" },
      { "@type": "Organization", name: "Chrysalis / EZ Vidya" },
      { "@type": "CollegeOrUniversity", name: "BIHER" },
      { "@type": "CollegeOrUniversity", name: "Symbiosis Centre for Distance Learning" },
      { "@type": "CollegeOrUniversity", name: "MIT-WPU" },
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
