import type React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Analytics } from "@vercel/analytics/react"
import { Suspense } from "react"
import "./globals.css"

export const metadata = {
  title: "WS New Horizons - Premium Peanut Processing",
  description:
    "Since 2016, WS New Horizons has delivered trusted peanut blanching, roasting, trading, and peanut butter production with a focus on safety, quality, and innovation.",
  keywords:
    "peanut processing, peanut blanching, peanut roasting, peanut butter production, food safety, FSSC 22000, halal, kosher, South Africa",
  authors: [{ name: "WS New Horizons" }],
  creator: "WS New Horizons",
  publisher: "WS New Horizons",
  robots: "index, follow",
  metadataBase: new URL("https://wsnewhorizons.vercel.app"),

  // Open Graph meta tags for social sharing
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://wsnewhorizons.vercel.app",
    siteName: "WS New Horizons",
    title: "WS New Horizons - Premium Peanut Processing",
    description:
      "Since 2016, WS New Horizons has delivered trusted peanut blanching, roasting, trading, and peanut butter production with a focus on safety, quality, and innovation.",
    images: [
      {
        url: "/images/WSNH-Logo-New-2025.jpg",
        width: 1200,
        height: 630,
        alt: "WS New Horizons Logo - Premium Peanut Processing",
        type: "image/jpeg",
      },
    ],
  },

  // Twitter Card meta tags
  twitter: {
    card: "summary_large_image",
    site: "@wsnewhorizons",
    creator: "@wsnewhorizons",
    title: "WS New Horizons - Premium Peanut Processing",
    description:
      "Since 2016, WS New Horizons has delivered trusted peanut blanching, roasting, trading, and peanut butter production with a focus on safety, quality, and innovation.",
    images: ["/images/WSNH-Logo-New-2025.jpg"],
  },

  // Additional meta tags
  other: {
    "theme-color": "#AD0C12",
    "msapplication-TileColor": "#AD0C12",
    "msapplication-TileImage": "/images/WSNH-Logo-New-2025.jpg",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "WS New Horizons (Pty) Ltd",
    alternateName: "WS New Horizons",
    description:
      "Premium peanut processing company specializing in blanching, roasting, trading, and peanut butter production since 2016.",
    url: "https://wsnewhorizons.vercel.app",
    logo: "https://wsnewhorizons.vercel.app/images/WSNH-Logo-New-2025.jpg",
    image: "https://wsnewhorizons.vercel.app/images/WSNH-Logo-New-2025.jpg",
    foundingDate: "2016",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10 Nicholls Street",
      addressLocality: "Chamdor",
      addressRegion: "Gauteng",
      postalCode: "1739",
      addressCountry: "ZA",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+27-10-601-6084",
        contactType: "customer service",
        availableLanguage: "English",
        areaServed: "ZA",
      },
      {
        "@type": "ContactPoint",
        email: "info@wsnh.co.za",
        contactType: "customer service",
        availableLanguage: "English",
      },
    ],
    founder: [
      {
        "@type": "Person",
        name: "Wayne Strydom",
        jobTitle: "Co-Founder",
      },
      {
        "@type": "Person",
        name: "Sean Johnston",
        jobTitle: "Co-Founder",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "South Africa",
    },
    knowsAbout: [
      "Peanut Processing",
      "Peanut Blanching",
      "Peanut Roasting",
      "Peanut Butter Production",
      "Food Safety",
      "FSSC 22000",
      "Halal Certification",
      "Kosher Certification",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "FSSC 22000 Version 6",
        credentialCategory: "Food Safety Certification",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Halal Certification",
        credentialCategory: "Religious Dietary Certification",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Kosher Certification",
        credentialCategory: "Religious Dietary Certification",
      },
    ],
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}>
            <Navigation />
            {children}
            <Footer />
            <WhatsAppFloat />
            <Analytics />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  )
}
