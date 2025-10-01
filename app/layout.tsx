import type React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Analytics } from "@vercel/analytics/react"
import { Suspense } from "react"
import "./globals.css"

export const metadata = {
  metadataBase: new URL("https://wsnh.co.za"),
  title: {
    default: "Peanut Butter Production & Contract Packing | WS New Horizons",
    template: "%s | WS New Horizons",
  },
  description:
    "WS New Horizons specializes in peanut processing, peanut butter production, and contract packing services in South Africa. FSSC 22000 certified facility offering blanching, roasting, and private-label peanut butter manufacturing.",
  keywords: [
    "peanut butter production",
    "contract packing",
    "peanut processing",
    "peanut blanching",
    "peanut roasting",
    "private label peanut butter",
    "peanut butter manufacturer South Africa",
    "FSSC 22000 certified",
    "halal peanut butter",
    "kosher peanut butter",
    "peanut trading",
    "food processing South Africa",
    "peanut butter contract packing",
    "commercial peanut processing",
    "peanut supplier",
    "blanched peanuts",
    "roasted peanuts",
    "peanut butter wholesale",
    "food manufacturing South Africa",
    "Krugersdorp peanut processing",
  ],
  authors: [{ name: "WS New Horizons", url: "https://wsnh.co.za" }],
  creator: "WS New Horizons",
  publisher: "WS New Horizons",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Open Graph meta tags for social sharing
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://wsnh.co.za",
    siteName: "WS New Horizons",
    title: "Peanut Butter Production & Contract Packing | WS New Horizons",
    description:
      "WS New Horizons specializes in peanut processing, peanut butter production, and contract packing services in South Africa. FSSC 22000 certified facility offering blanching, roasting, and private-label peanut butter manufacturing.",
    images: [
      {
        url: "/images/WSNH-Logo-New-2025.jpg",
        width: 1200,
        height: 630,
        alt: "WS New Horizons - Premium Peanut Processing & Contract Packing",
        type: "image/jpeg",
      },
    ],
  },

  // Twitter Card meta tags
  twitter: {
    card: "summary_large_image",
    title: "Peanut Butter Production & Contract Packing | WS New Horizons",
    description:
      "WS New Horizons specializes in peanut processing, peanut butter production, and contract packing services in South Africa.",
    images: ["/images/WSNH-Logo-New-2025.jpg"],
  },

  // Verification tags (add your verification codes when you get them)
  verification: {
    google: "your-google-verification-code", // Replace with actual code from Google Search Console
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },

  // Additional meta tags
  other: {
    "theme-color": "#AD0C12",
    "msapplication-TileColor": "#AD0C12",
    "msapplication-TileImage": "/images/WSNH-Logo-New-2025.jpg",
  },

  // Canonical URL
  alternates: {
    canonical: "https://wsnh.co.za",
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
      "Premium peanut processing company specializing in peanut butter production, contract packing, blanching, roasting, and trading since 2016.",
    url: "https://wsnh.co.za",
    logo: "https://wsnh.co.za/images/WSNH-Logo-New-2025.jpg",
    image: "https://wsnh.co.za/images/WSNH-Logo-New-2025.jpg",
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
        email: "sales@wsnh.co.za",
        contactType: "sales",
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
      "Peanut Butter Production",
      "Contract Packing",
      "Peanut Blanching",
      "Peanut Roasting",
      "Private Label Manufacturing",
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
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Peanut Butter Production",
          description: "Commercial peanut butter manufacturing with contract packing and private-label services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Peanut Blanching",
          description: "Industrial peanut blanching services for food-grade applications",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Peanut Roasting",
          description: "Commercial peanut roasting with customizable roast profiles",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Peanut Trading",
          description: "Supply of high-quality peanuts for commercial and industrial use",
        },
      },
    ],
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
