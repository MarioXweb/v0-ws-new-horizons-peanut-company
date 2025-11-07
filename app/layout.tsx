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
    default: "Peanut Butter Supplier & Manufacturer | Private Label South Africa",
    template: "%s | WS New Horizons",
  },
  description:
    "We produce high-quality peanut butter, peanuts, and ground nuts, including roasting, blanching, packaging, and private label manufacturing in South Africa. FSSC 22000 certified peanut butter supplier serving wholesalers, retailers, and businesses.",
  keywords: [
    "peanut butter manufacturer South Africa",
    "private label peanut butter",
    "bulk peanut butter supply",
    "peanut butter supplier",
    "ground nuts supplier",
    "peanuts South Africa",
    "peanut butter production",
    "contract packing peanut butter",
    "peanut processing facility",
    "peanut blanching services",
    "peanut roasting South Africa",
    "wholesale peanut butter",
    "private label manufacturer",
    "peanut butter packaging",
    "FSSC 22000 peanut butter",
    "halal peanut butter manufacturer",
    "kosher peanut butter supplier",
    "peanut butter factory South Africa",
    "commercial peanut processing",
    "peanut butter wholesale",
    "groundnut supplier",
    "groundnut processing",
    "peanut butter contract manufacturing",
    "own brand peanut butter",
    "white label peanut butter",
    "peanut butter for retailers",
    "bulk groundnuts",
    "blanched peanuts supplier",
    "roasted peanuts wholesale",
    "peanut trading South Africa",
    "Gauteng peanut supplier",
    "Krugersdorp food manufacturer",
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
  category: "Food Manufacturing",
  icons: {
    icon: [
      { url: "/logo-google-ad.png", sizes: "512x512", type: "image/png" },
      { url: "https://wsnh.co.za/logo-google-ad.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/logo-google-ad.png", sizes: "512x512", type: "image/png" },
      { url: "https://wsnh.co.za/logo-google-ad.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/logo-google-ad.png", type: "image/png" }],
  },

  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://wsnh.co.za",
    siteName: "WS New Horizons - Peanut Butter Manufacturer",
    title: "Peanut Butter Supplier & Manufacturer | Private Label South Africa",
    description:
      "We produce high-quality peanut butter, peanuts, and ground nuts, including roasting, blanching, packaging, and private label manufacturing in South Africa.",
    images: [
      {
        url: "https://wsnh.co.za/logo-google-ad.png",
        width: 512,
        height: 512,
        alt: "WS New Horizons - Premium Peanut Butter Manufacturer & Supplier in South Africa",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Peanut Butter Supplier & Manufacturer | Private Label South Africa",
    description:
      "We produce high-quality peanut butter, peanuts, and ground nuts, including roasting, blanching, packaging, and private label manufacturing in South Africa.",
    images: ["https://wsnh.co.za/logo-google-ad.png"],
  },

  // Verification tags
  verification: {
    google: "your-google-verification-code", // Replace with actual code from Google Search Console
  },

  other: {
    "theme-color": "#AD0C12",
    "msapplication-TileColor": "#AD0C12",
    "msapplication-TileImage": "/logo-google-ad.png",
    "geo.region": "ZA-GT",
    "geo.placename": "Krugersdorp",
    "geo.position": "-26.123456;27.723456",
    ICBM: "-26.123456, 27.723456",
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
    alternateName: ["WS New Horizons", "WSNH"],
    description:
      "Premium peanut butter manufacturer and supplier in South Africa, specializing in private label peanut butter production, contract packing, peanut blanching, roasting, and ground nuts supply since 2016.",
    url: "https://wsnh.co.za",
    logo: {
      "@type": "ImageObject",
      "@id": "https://wsnh.co.za/#logo",
      url: "https://wsnh.co.za/logo-google-ad.png",
      contentUrl: "https://wsnh.co.za/logo-google-ad.png",
      width: "512",
      height: "512",
      caption: "WS New Horizons - Peanut Butter Manufacturer Logo",
    },
    image: {
      "@type": "ImageObject",
      "@id": "https://wsnh.co.za/#image",
      url: "https://wsnh.co.za/logo-google-ad.png",
      width: "512",
      height: "512",
    },
    foundingDate: "2016",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10 Nicholls Street",
      addressLocality: "Chamdor",
      addressRegion: "Gauteng",
      postalCode: "1739",
      addressCountry: "ZA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "-26.123456",
      longitude: "27.723456",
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
      "Peanut Butter Manufacturing",
      "Private Label Production",
      "Contract Packing",
      "Peanut Processing",
      "Ground Nuts Supply",
      "Peanut Blanching",
      "Peanut Roasting",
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
          "@type": "Product",
          name: "Private Label Peanut Butter",
          description:
            "Custom branded peanut butter manufacturing for retailers, wholesalers, and businesses across South Africa",
          category: "Food Products",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Bulk Peanut Butter Supply",
          description: "Wholesale peanut butter supply for commercial and industrial customers",
          category: "Food Supply",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Blanched Peanuts",
          description: "Premium blanched peanuts and ground nuts for food manufacturing and retail",
          category: "Food Products",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Roasted Peanuts",
          description: "High-quality roasted peanuts and ground nuts with custom roast profiles",
          category: "Food Products",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Contract Packing Services",
          description: "Professional contract packing and packaging services for peanut butter and ground nuts",
          category: "Food Services",
        },
      },
    ],
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/logo-google-ad.png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/logo-google-ad.png" />
        <link rel="shortcut icon" href="/logo-google-ad.png" />
      </head>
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
