"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function ServicesPage() {
  return (
    <main className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[600px]">
        <div className="absolute inset-0">
          <Image
            src="/images/services-facility.jpg"
            alt="WS New Horizons Processing Equipment"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4 max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-md"
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-white drop-shadow-md"
            >
              WS New Horizons offers comprehensive peanut processing services with state-of-the-art equipment and a
              focus on quality, safety, and innovation. Explore our range of specialized services below.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-16">
            {[
              {
                title: "Peanut Butter Production",
                description:
                  "At WS New Horizons, we operate a modern peanut butter production facility equipped with state-of-the-art machinery to produce high-quality smooth and crunchy peanut butter using carefully selected, locally sourced peanuts. Our advanced processing equipment ensures a consistent, premium product with a rich, natural flavor and creamy texture. In addition to our own Nutbros brand, we offer private-label packaging solutions, allowing clients to market peanut butter under their own brand with confidence in our quality and food safety standards.",
                image: "/images/peanut-butter-production-facility.jpg",
              },
              {
                title: "Peanut Roasting",
                description:
                  "Our industrial-grade roasting facility offers precision roasting services that bring out the optimal flavor profile of peanuts. Using advanced roasting equipment, our controlled process ensures consistent color, texture, and taste across all batches. We can customize the roast level according to your specific requirements, from light to dark roast profiles, all while maintaining the highest quality standards.",
                image: "/images/peanut-roasting-facility.jpg",
              },
              {
                title: "Peanut Blanching",
                description:
                  "We specialize in high-precision peanut blanching using state-of-the-art equipment, delivering clean, skinless peanut splits ideal for further processing or direct consumption. Our advanced blanching facility features modern machinery with strict quality controls, ensuring consistent blanching that maintains the peanuts' natural flavor, appearance, and texture. Our process is designed to minimize damage and maximize yield, making us a trusted supplier for local and international food-grade applications.",
                image: "/images/peanut-blanching-facility.jpg",
              },
              {
                title: "Peanut Trading",
                description:
                  "As experienced traders in the peanut industry, we source and supply high-quality peanuts to meet your specific needs. Our extensive network of suppliers allows us to provide various grades and types of peanuts at competitive prices. We handle all logistics to ensure timely delivery and maintain strong relationships with both local and international suppliers.",
                image: "/images/peanut-trading-truck.jpg",
              },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col ${idx % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}
              >
                <div className="w-full md:w-1/2 relative h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-lg">
                  <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
                </div>
                <div className="md:w-1/2">
                  <h2 className="text-3xl font-bold mb-4 text-[#7F090E]">{service.title}</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">{service.description}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#7F090E]">Onsite Laboratory</h2>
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold mb-4 text-[#7F090E]">Advanced Testing Capabilities</h3>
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
                    <h4 className="font-semibold text-[#7F090E] mb-2">{test.title}</h4>
                    <p className="text-gray-600 text-sm">{test.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-[#7F090E]">Quality Assurance</h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-700">
              At WS New Horizons, quality is at the heart of everything we do. Our comprehensive quality assurance
              program ensures that all our products and services meet the highest standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "On-site Laboratory",
                description:
                  "Our dedicated laboratory conducts rigorous testing for Aflatoxins, FFA, and Peroxide Values.",
              },
              {
                title: "Certified Processes",
                description:
                  "All our processes are certified to international standards including FSSC 22000, HACCP, Halal, and Kosher.",
              },
              {
                title: "Continuous Monitoring",
                description:
                  "We implement continuous monitoring systems throughout our production process to ensure consistent quality.",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-gray-50 p-6 rounded-xl shadow-md"
              >
                <h3 className="text-xl font-semibold mb-3 text-[#7F090E]">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
