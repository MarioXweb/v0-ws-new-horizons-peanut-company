"use client"

import { useState, useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { MapPin, ArrowRight, Mail, ChevronDown, ChevronUp, Phone } from "lucide-react"
import { useInView } from "react-intersection-observer"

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
      alt: "FSSC 22000 Version 6 Certification",
      link: "/certifications/fssc",
    },
    {
      name: "Halal Certified",
      image: "/certs/halal.png",
      alt: "Halal Certification",
      link: "/certifications/halal",
    },
    {
      name: "Kosher Certified",
      image: "/certs/kosher.png",
      alt: "Kosher Certification",
      link: "/certifications/kosher",
    },
  ]

  // FAQ Data
  const faqData = [
    {
      question: "Do you export internationally?",
      answer:
        "Yes, we export our premium peanut products to various countries. We have experience in international logistics and can handle all necessary documentation and certifications for export.",
    },
    {
      question: "Can we use our own label?",
      answer:
        "We offer contract packing services and can produce peanut butter under your own brand. We provide private-label packaging solutions with confidence in our quality and food safety standards.",
    },
    {
      question: "What are your lead times?",
      answer:
        "Lead times vary depending on the product and quantity. Contact us for specific timing on your requirements.",
    },
    {
      question: "What certifications do you have?",
      answer:
        "We maintain FSSC 22000 Version 6, Halal, and Kosher certifications. Our facility also has an onsite laboratory for quality testing including Aflatoxins, FFA, and Peroxide Values.",
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="font-sans text-gray-900">
      {/* Hero Banner */}
      <section className="relative w-full h-[600px]">
        <div className="absolute inset-0">
          <Image
            src="/images/behind-logo.jpg"
            alt="Premium Peanuts Background"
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
              Welcome to WS New Horizons
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-white drop-shadow-md"
            >
              Producers of premium peanut butters and spreads, with expert blanching and roasting services for all your
              peanut needs.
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
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#AD0C12]">About WS New Horizons</h2>
            <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-8">
              Our state-of-the-art processing facility specializes in peanut butter and peanut spread production. We
              also offer trading and peanut blanching and roasting.
            </p>
            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-[#AD0C12] text-[#AD0C12] hover:bg-[#AD0C12] hover:text-white px-8 py-3 font-semibold bg-transparent"
              >
                Read Full Story <ArrowRight className="ml-2 h-5 w-5" />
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">Our Services</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Comprehensive peanut processing services with state-of-the-art equipment and a focus on quality, safety,
              and innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Peanut Butter Production",
                description:
                  "Modern peanut butter production facility with contract packing services for private-label solutions.",
                image: "/images/peanut-butter-production-facility.jpg",
                link: "/services",
              },
              {
                title: "Peanut Roasting",
                description:
                  "Industrial-grade roasting equipment that brings out optimal flavor profiles with consistent results.",
                image: "/images/peanut-roasting-facility.jpg",
                link: "/services",
              },
              {
                title: "Peanut Blanching",
                description:
                  "State-of-the-art blanching facility delivering clean, skinless peanut splits with precision and consistency.",
                image: "/images/peanut-blanching-facility.jpg",
                link: "/services",
              },
              {
                title: "Peanut Trading",
                description:
                  "Sourcing and supplying high-quality peanuts to meet your specific needs with competitive pricing.",
                image: "/images/peanut-trading-truck.jpg",
                link: "/services",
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
                  <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">Our Premium Products</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Discover our range of high-quality peanut products, crafted with care and precision.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Peanut Butter Production",
                description: "Smooth and crunchy peanut butter — locally produced and available in your own brand.",
                image: "/images/peanut-butter-splash.png",
              },
              {
                name: "Premium Blanched Peanuts",
                description: "High-quality blanched peanuts for commercial use",
                image: "/images/blanched-peanuts.jpg",
              },
              {
                name: "Roasted Peanuts",
                description: "Perfectly roasted peanuts with rich flavor and crunch",
                image: "/images/roasted-peanuts.jpg",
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
                      alt={product.name}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">Onsite Laboratory</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our dedicated onsite laboratory ensures the highest quality standards through comprehensive testing and
              analysis.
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
                alt="WS New Horizons Onsite Laboratory"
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
                <h3 className="text-2xl font-bold mb-4 text-[#AD0C12]">Advanced Testing Capabilities</h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  To uphold the safety and integrity of our products, we maintain a fully equipped onsite laboratory for
                  aflatoxin testing, while partnering with accredited external laboratories like PPECB and Bureau
                  Veritas for comprehensive quality analysis including FFA and Peroxide Value testing.
                </p>
              </div>

              <div className="grid gap-4">
                {[
                  {
                    title: "Aflatoxin Testing",
                    description:
                      "Comprehensive onsite screening for aflatoxin contamination to ensure food safety compliance.",
                  },
                  {
                    title: "External Lab Partnership",
                    description:
                      "FFA and Peroxide Value testing conducted through accredited labs like PPECB and Bureau Veritas.",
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">Our Certifications</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We maintain the highest standards of quality and safety through internationally recognized certifications.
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#AD0C12]">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-700">Get answers to common questions about our services and products.</p>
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

      {/* Call-To-Action Section - Updated to link to /quote */}
      <section className="py-20 px-6 bg-[#AD0C12] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Experience Premium Quality?</h2>
            <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
              Contact us today to request samples or discuss how our products can meet your specific needs.
            </p>

            <div className="flex justify-center">
              <Link href="/quote">
                <Button
                  size="lg"
                  className="bg-white text-[#AD0C12] px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  Get a Quote
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA Section - Updated with Wayne Strydom */}
      <section className="py-16 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* General Info */}
            <div className="text-center">
              <button
                onClick={() => window.open("tel:0106016084", "_blank")}
                className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full mb-4 mx-auto block transition-all duration-300 hover:scale-110"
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
              >
                <Mail className="h-8 w-8" />
              </button>
              <h3 className="text-lg font-semibold mb-2">Sales Team</h3>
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
              >
                <Mail className="h-8 w-8" />
              </button>
              <h3 className="text-lg font-semibold mb-2">General Email</h3>
              <button onClick={handleEmailClick} className="text-white hover:text-blue-200 transition-colors underline">
                info@wsnh.co.za
              </button>
            </div>

            {/* Address */}
            <div className="text-center">
              <button
                onClick={handleAddressClick}
                className="bg-white/20 hover:bg-white/30 text-white p-4 rounded-full mb-4 mx-auto block transition-all duration-300 hover:scale-110"
              >
                <MapPin className="h-8 w-8" />
              </button>
              <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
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
            <h2 className="text-2xl font-bold text-[#AD0C12] mb-4">Find Us</h2>
            <p className="text-gray-600">Visit our facility in Krugersdorp</p>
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
                title="WS New Horizons Location"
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
    </main>
  )
}
