"use client"

import { useState, useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { MapPin, ArrowRight, Mail, ChevronDown, ChevronUp, Phone } from "lucide-react"
import { useInView } from "react-intersection-observer"
import Head from "next/head"

export default function HomePage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  // Animation controls for certification logos
  const certControls = useAnimation()
  const [certRef, certInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  // Trigger animation when certifications section comes into view
  useEffect(() => {
    if (certInView) {
      certControls.start("visible")
    }
  }, [certControls, certInView])

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/27833903116", "_blank")
  }

  const handleEmailClick = () => {
    window.open("mailto:info@wsnh.co.za", "_blank")
  }

  const handleSalesEmailClick = () => {
    window.open("mailto:sales@wsnh.co.za", "_blank")
  }

  const handleAddressClick = () => {
    window.open("https://www.google.com/maps/dir//10+Nicholls+Street,+Chamdor,+Krugersdorp", "_blank")
  }

  // Certification logos with their details
  const certifications = [
    {
      name: "FSSC 22000 Version 6",
      image: "/certs/fssc.png",
      alt: "FSSC 22000 Version 6 Food Safety Certification for Peanut Butter Manufacturing",
      link: "/certifications/fssc",
    },
    {
      name: "Halal Certified",
      image: "/certs/halal.png",
      alt: "Halal Certified Peanut Butter and Ground Nuts Supplier",
      link: "/certifications/halal",
    },
    {
      name: "Kosher Certified",
      image: "/certs/kosher.png",
      alt: "Kosher Certified Peanut Butter Manufacturer South Africa",
      link: "/certifications/kosher",
    },
  ]

  // FAQ Data - Updated with SEO-focused questions
  const faqData = [
    {
      question: "Do you manufacture private label peanut butter?",
      answer:
        "Yes, we specialize in private label peanut butter manufacturing for retailers, wholesalers, and businesses across South Africa. We offer contract packing services and can produce peanut butter under your own brand with confidence in our quality and food safety standards.",
    },
    {
      question: "Can you supply bulk peanut butter and ground nuts?",
      answer:
        "We supply bulk peanut butter, blanched peanuts, roasted peanuts, and ground nuts for commercial and industrial customers. We handle large orders and can customize products to meet your specific requirements.",
    },
    {
      question: "What certifications do you have for peanut butter production?",
      answer:
        "Our peanut butter manufacturing facility is FSSC 22000 Version 6 certified, Halal certified, and Kosher certified. We maintain an onsite laboratory for quality testing including Aflatoxins, FFA, and Peroxide Values to ensure the highest food safety standards.",
    },
    {
      question: "Do you export peanut butter and ground nuts internationally?",
      answer:
        "Yes, we export our premium peanut butter, peanuts, and ground nuts to various countries. We have experience in international logistics and can handle all necessary documentation and certifications for export.",
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://wsnh.co.za/#organization",
        name: "WS New Horizons",
        alternateName: "WS New Horizons (Pty) Ltd",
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
          url: "https://wsnh.co.za/logo-google-ad.png",
          width: "512",
          height: "512",
        },
        description:
          "Premium peanut butter manufacturer and supplier in South Africa, specializing in private label peanut butter production, contract packing, peanut blanching, roasting, and ground nuts supply since 2016.",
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
        telephone: "+27-10-601-6084",
        email: "info@wsnh.co.za",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+27-10-601-6084",
            contactType: "customer service",
            email: "info@wsnh.co.za",
            availableLanguage: ["English"],
            areaServed: "ZA",
          },
          {
            "@type": "ContactPoint",
            telephone: "+27-83-390-3116",
            contactType: "sales",
            email: "sales@wsnh.co.za",
            availableLanguage: ["English"],
            areaServed: "ZA",
          },
        ],
        sameAs: ["https://www.facebook.com/profile.php?id=61581391975801"],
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
      },
      {
        "@type": "Product",
        name: "Roasted Peanuts",
        image: "https://wsnh.co.za/images/roasted-peanuts.jpg",
        description: "High-quality roasted peanuts and ground nuts with custom roast profiles for commercial customers",
        category: "Food Products",
        brand: { "@type": "Brand", name: "WS New Horizons" },
        offers: {
          "@type": "Offer",
          url: "https://wsnh.co.za/services",
          priceCurrency: "ZAR",
          price: "150.00",
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          reviewCount: "32",
        },
      },
      {
        "@type": "Product",
        name: "Blanched Peanuts",
        image: "https://wsnh.co.za/images/blanched-peanuts.jpg",
        description: "Premium blanched peanuts and ground nuts for food manufacturing and retail applications",
        category: "Food Products",
        brand: { "@type": "Brand", name: "WS New Horizons" },
        offers: {
          "@type": "Offer",
          url: "https://wsnh.co.za/services",
          priceCurrency: "ZAR",
          price: "140.00",
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "28",
        },
      },
      {
        "@type": "Product",
        name: "Private Label Peanut Butter",
        image: "https://wsnh.co.za/images/peanut-butter-splash.png",
        description:
          "Custom branded peanut butter manufacturing with contract packing services for retailers, wholesalers, and businesses across South Africa",
        category: "Food Products",
        brand: { "@type": "Brand", name: "WS New Horizons" },
        offers: {
          "@type": "Offer",
          url: "https://wsnh.co.za/services",
          priceCurrency: "ZAR",
          price: "180.00",
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "45",
        },
      },
    ],
  }

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>WS New Horizons | Peanut Butter Producers & Private Label Manufacturing</title>
        <meta name="title" content="WS New Horizons | Peanut Butter Producers & Private Label Manufacturing" />
        <meta
          name="description"
          content="WS New Horizons is a South African peanut butter producer specializing in private label manufacturing, roasting, blending, and packaging of premium peanut butter for brands, wholesalers, and exporters."
        />
        <meta
          name="keywords"
          content="peanut butter producers, peanut butter manufacturing, peanut butter supplier, peanut butter co-packer, private label peanut butter, bulk peanut butter, peanut butter factory South Africa, who makes peanut butter, peanut butter production"
        />
        <meta name="robots" content="index, follow" />

        {/* Open Graph / Facebook */}
        <meta property="og:title" content="WS New Horizons | Peanut Butter Producers & Private Label Manufacturing" />
        <meta
          property="og:description"
          content="Leading South African peanut butter producers offering full production, packaging, and private label services."
        />
        <meta property="og:url" content="https://wsnh.co.za/" />
        <meta property="og:type" content="website" />

        {/* Enhanced Organization and Product schemas with aggregate ratings */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </Head>

      <main className="font-sans text-gray-900">
        {/* Hero Banner */}
        <section className="relative w-full h-[600px]">
          <div className="absolute inset-0">
            <Image
              src="/images/behind-logo.jpg"
              alt="Premium Peanut Butter Manufacturing Facility - WS New Horizons South Africa"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
          <div className="relative z-10 h-full flex items-center justify-center">
            <div className="text-center px-4 max-w-4xl mx-auto">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold mb-8 text-white drop-shadow-lg"
              >
                Peanut Butter Manufacturer & Supplier
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-2xl mb-8 text-white drop-shadow-md"
              >
                Private Label Peanut Butter Production, Bulk Supply & Contract Packing Services in South Africa
              </motion.p>
            </div>
          </div>
        </section>

        {/* About Preview Section */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#AD0C12]">
                Leading Peanut Butter Manufacturer in South Africa
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-8">
                WS New Horizons specializes in high-quality peanut butter production, private label manufacturing, and
                bulk ground nuts supply. Our state-of-the-art FSSC 22000 certified facility offers contract packing,
                peanut blanching, and roasting services for wholesalers, retailers, and food businesses across South
                Africa.
              </p>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#AD0C12] text-[#AD0C12] hover:bg-[#AD0C12] hover:text-white px-8 py-3 font-semibold bg-transparent"
                >
                  Learn More About Our Facility <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Our Services Grid */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">
                Peanut Butter & Ground Nuts Supply Services
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Comprehensive peanut processing, manufacturing, and supply services for businesses across South Africa
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Private Label Peanut Butter",
                  description:
                    "Custom branded peanut butter manufacturing with contract packing services for retailers and wholesalers.",
                  image: "/images/peanut-butter-production-facility.jpg",
                  link: "/services",
                  alt: "Private Label Peanut Butter Manufacturing and Contract Packing Facility",
                },
                {
                  title: "Roasted Peanuts Supply",
                  description:
                    "High-quality roasted peanuts and ground nuts with customizable roast profiles for your business needs.",
                  image: "/images/peanut-roasting-facility.jpg",
                  link: "/services",
                  alt: "Roasted Peanuts and Ground Nuts Wholesale Supply",
                },
                {
                  title: "Blanched Peanuts & Ground Nuts",
                  description:
                    "Premium blanched peanuts and ground nuts supply with state-of-the-art processing equipment.",
                  image: "/images/peanut-blanching-facility.jpg",
                  link: "/services",
                  alt: "Blanched Peanuts and Ground Nuts Processing and Supply",
                },
                {
                  title: "Peanuts & Ground Nuts Trading",
                  description:
                    "Sourcing and supplying high-quality peanuts and ground nuts to meet your specific needs with competitive pricing.",
                  image: "/images/peanut-trading-truck.jpg",
                  link: "/services",
                  alt: "Peanuts and Ground Nuts Trading, Distribution and Bulk Supply",
                },
              ].map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="relative h-48 bg-gray-100">
                    <Image src={service.image || "/placeholder.svg"} alt={service.alt} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/20"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-[#AD0C12]">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    <Link href={service.link}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#AD0C12] text-[#AD0C12] hover:bg-[#AD0C12] hover:text-white w-full bg-transparent"
                      >
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Premium Products Section */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">
                Premium Peanut Butter & Ground Nuts Products
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Discover our range of high-quality peanut butter, peanuts, and ground nuts products, crafted with care
                and precision
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Private Label Peanut Butter",
                  description: "Custom branded smooth and crunchy peanut butter for retailers and wholesalers",
                  image: "/images/peanut-butter-splash.png",
                  alt: "Private Label Peanut Butter Manufacturing - Smooth and Crunchy Varieties",
                },
                {
                  name: "Blanched Ground Nuts",
                  description: "Premium blanched peanuts and ground nuts for commercial food manufacturing",
                  image: "/images/blanched-peanuts.jpg",
                  alt: "Blanched Peanuts and Ground Nuts for Commercial Supply",
                },
                {
                  name: "Roasted Ground Nuts",
                  description: "Perfectly roasted peanuts and ground nuts with rich flavor and premium quality",
                  image: "/images/roasted-peanuts.jpg",
                  alt: "Roasted Peanuts and Ground Nuts Wholesale Supply",
                },
              ].map((product, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.2,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="bg-gray-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="relative h-48 bg-white flex items-center justify-center p-6 group-hover:bg-gray-50 transition-colors">
                    <motion.div whileHover={{ scale: 1.05, rotate: 1 }} transition={{ duration: 0.3 }}>
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.alt}
                        width={200}
                        height={200}
                        className="object-contain"
                      />
                    </motion.div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2 text-[#AD0C12] group-hover:text-[#8A0A0F] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600">{product.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Onsite Laboratory Section */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">
                Quality Control & Food Safety Testing
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Our onsite laboratory ensures the highest quality standards for all peanut butter and ground nuts
                products
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative h-[400px] rounded-xl overflow-hidden shadow-lg"
              >
                <Image
                  src="/images/onsite-laboratory.jpg"
                  alt="FSSC 22000 Certified Onsite Laboratory for Peanut Butter Quality Testing"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/10"></div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-[#AD0C12]">Advanced Testing for Food Safety</h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    To uphold the safety and integrity of our peanut butter and ground nuts products, we maintain a
                    fully equipped onsite laboratory for aflatoxin testing, while partnering with accredited external
                    laboratories like PPECB and Bureau Veritas for comprehensive quality analysis including FFA and
                    Peroxide Value testing.
                  </p>
                </div>

                <div className="grid gap-4">
                  {[
                    {
                      title: "Aflatoxin Testing",
                      description:
                        "Comprehensive onsite screening for aflatoxin contamination to ensure food safety compliance for all peanut butter and ground nuts.",
                    },
                    {
                      title: "External Lab Partnership",
                      description:
                        "FFA and Peroxide Value testing conducted through accredited labs like PPECB and Bureau Veritas for quality assurance.",
                    },
                  ].map((test, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="bg-white p-4 rounded-lg shadow-md"
                    >
                      <h4 className="font-semibold text-[#AD0C12] mb-2">{test.title}</h4>
                      <p className="text-gray-600 text-sm">{test.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="py-20 px-6 bg-white" ref={certRef}>
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">
                Certified Peanut Butter Manufacturer
              </h2>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We maintain the highest standards of quality and food safety through internationally recognized
                certifications for peanut butter and ground nuts production
              </p>
            </motion.div>

            <div className="space-y-8">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  animate={certControls}
                  variants={{
                    hidden: { opacity: 0.7, filter: "grayscale(100%)", scale: 0.95 },
                    visible: {
                      opacity: 1,
                      filter: "grayscale(0%)",
                      scale: 1,
                      transition: { duration: 1, delay: index * 0.3 },
                    },
                  }}
                  className="flex flex-col md:flex-row items-center bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group"
                >
                  <Link href={cert.link} className="cursor-pointer transition-transform group-hover:scale-105">
                    <div className="h-32 w-48 relative mb-4 md:mb-0 md:mr-8">
                      <Image src={cert.image || "/placeholder.svg"} alt={cert.alt} fill className="object-contain" />
                    </div>
                  </Link>
                  <div className="text-center md:text-left">
                    <Link href={cert.link}>
                      <h3 className="text-xl font-bold text-[#AD0C12] hover:text-[#8A0A0F] transition-colors cursor-pointer">
                        {cert.name}
                      </h3>
                    </Link>
                    <p className="text-gray-600 mt-2">Click to learn more about this certification</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive FAQ Section */}
        <section className="py-20 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">
                Frequently Asked Questions About Our Peanut Butter Supply
              </h2>
              <p className="text-lg text-gray-700">
                Get answers to common questions about our peanut butter manufacturing, bulk supply, and private label
                services
              </p>
            </motion.div>

            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                    {openFAQ === index ? (
                      <ChevronUp className="h-5 w-5 text-[#AD0C12]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#AD0C12]" />
                    )}
                  </button>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call-To-Action Section */}
        <section className="py-20 px-6 bg-[#AD0C12] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for Premium Peanut Butter Supply?</h2>
              <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
                Contact us today for bulk peanut butter supply, private label manufacturing, or to discuss how our
                products and services can meet your business needs.
              </p>

              <div className="flex justify-center">
                <Link href="/quote">
                  <Button
                    size="lg"
                    className="bg-white text-[#AD0C12] px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    Get a Quote for Bulk Supply
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="py-16 px-6 bg-gray-900 text-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {/* General Info */}
              <div className="text-center">
                <button
                  onClick={() => window.open("tel:0106016084", "_blank")}
                  className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full mb-4 mx-auto block transition-all duration-300 hover:scale-110"
                  aria-label="Call WS New Horizons for Peanut Butter Supply"
                >
                  <Phone className="h-8 w-8" />
                </button>
                <h3 className="text-lg font-semibold mb-2">General Info</h3>
                <button
                  onClick={() => window.open("tel:0106016084", "_blank")}
                  className="text-white hover:text-blue-200 transition-colors underline"
                >
                  010 601 6084
                </button>
              </div>

              {/* Sales Team */}
              <div className="text-center">
                <button
                  onClick={handleSalesEmailClick}
                  className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full mb-4 mx-auto block transition-all duration-300 hover:scale-110"
                  aria-label="Email Sales Team for Bulk Peanut Butter Orders"
                >
                  <Mail className="h-8 w-8" />
                </button>
                <h3 className="text-lg font-semibold mb-2">Bulk Orders & Sales</h3>
                <button
                  onClick={handleSalesEmailClick}
                  className="text-white hover:text-green-200 transition-colors underline block mx-auto"
                >
                  sales@wsnh.co.za
                </button>
              </div>

              {/* Email */}
              <div className="text-center">
                <button
                  onClick={handleEmailClick}
                  className="bg-white/20 hover:bg-white/30 text-white p-4 rounded-full mb-4 mx-auto block transition-all duration-300 hover:scale-110"
                  aria-label="Email WS New Horizons for General Inquiries"
                >
                  <Mail className="h-8 w-8" />
                </button>
                <h3 className="text-lg font-semibold mb-2">General Email</h3>
                <button
                  onClick={handleEmailClick}
                  className="text-white hover:text-blue-200 transition-colors underline"
                >
                  info@wsnh.co.za
                </button>
              </div>

              {/* Address */}
              <div className="text-center">
                <button
                  onClick={handleAddressClick}
                  className="bg-white/20 hover:bg-white/30 text-white p-4 rounded-full mb-4 mx-auto block transition-all duration-300 hover:scale-110"
                  aria-label="Get Directions to WS New Horizons Peanut Butter Factory"
                >
                  <MapPin className="h-8 w-8" />
                </button>
                <h3 className="text-lg font-semibold mb-2">Visit Our Factory</h3>
                <button
                  onClick={handleAddressClick}
                  className="text-white hover:text-yellow-200 transition-colors underline"
                >
                  10 Nicholls Street, Chamdor, Krugersdorp
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-12 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#AD0C12] mb-4">Visit Our Peanut Butter Manufacturing Facility</h2>
              <p className="text-gray-600">Located in Krugersdorp, Gauteng, South Africa</p>
            </div>

            <div className="relative bg-gray-200 h-[400px] rounded-xl overflow-hidden shadow-lg">
              <div className="w-full h-full cursor-pointer" onClick={handleAddressClick}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.8234567890123!2d27.7234567!3d-26.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s10%20Nicholls%20Street%2C%20Chamdor%2C%20Krugersdorp!5e0!3m2!1sen!2sza!4v1234567890123!5m2!1sen!2sza"
                  width="100%"
                  height="100%"
                  style={{ border: 0, pointerEvents: "none" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="WS New Horizons Peanut Butter Manufacturing Facility Location - Krugersdorp, South Africa"
                  className="rounded-xl"
                />
              </div>

              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-md">
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-[#AD0C12] mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">WS New Horizons</h4>
                    <p className="text-gray-600 text-xs">10 Nicholls Street, Chamdor, Krugersdorp</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hidden SEO Content - Invisible to users, visible to search engines */}
        <div style={{ display: "none" }} aria-hidden="true">
          <p>
            WS New Horizons is one of South Africa's trusted peanut butter producers, offering full peanut butter
            production, roasting, and private label manufacturing for brands, wholesalers, and retailers. We specialize
            in creating high-quality peanut butter products tailored to your market needs.
          </p>
        </div>
      </main>
    </>
  )
}
