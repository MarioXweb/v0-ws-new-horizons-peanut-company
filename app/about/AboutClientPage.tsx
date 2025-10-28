"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function AboutClientPage() {
  return (
    <main className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[600px]">
        <div className="absolute inset-0">
          <Image
            src="/images/about-us-facility.jpg"
            alt="WS New Horizons Processing Facility"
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
              About WS New Horizons (Pty) Ltd
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl md:text-3xl font-semibold mb-6 text-white drop-shadow-md"
            >
              Trusted Excellence in Peanut Processing
            </motion.h2>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-lg leading-relaxed mb-6">
              Since our establishment in 2016, WS New Horizons (Pty) Ltd has grown into a trusted name in the peanut
              industry, offering premium peanut blanching, roasting, trading, and most recently, peanut butter
              production.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              Driven by a passion for excellence and innovation, we've proudly expanded our operations to include a
              state-of-the-art peanut butter processing plant, enabling us to deliver high-quality, locally produced
              peanut butter products to meet growing demand.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              Founded by friends and business partners Wayne Strydom and Sean Johnston, WS New Horizons is built on
              strong values, trust, and a shared vision. Our small but dedicated team is committed to delivering
              outstanding service and consistent quality, ensuring every product that leaves our facility meets the
              highest standards.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              To uphold the safety and integrity of our products, we maintain an onsite laboratory capable of testing
              for Aflatoxins, Free Fatty Acid (FFA) content, and Peroxide Values, ensuring strict quality control
              throughout the production process.
            </p>

            <p className="text-lg leading-relaxed mb-6">
              As part of our unwavering commitment to food safety, quality, and consumer trust, our facility is
              certified under FSSC 22000 Version 6. We are also Kosher and Halaal certified, meeting the diverse dietary
              and cultural needs of our valued customers.
            </p>

            <p className="text-lg leading-relaxed">
              Whether you're looking for expertly processed peanuts or premium peanut butter products, WS New Horizons
              is your reliable partner in the industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section - Updated with Real Photos */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#7F090E]">Meet Our Leadership</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                name: "Wayne Strydom",
                position: "Sales Manager",
                bio: "Wayne oversees client relations and sales operations, ensuring every partnership runs smoothly from inquiry to delivery. With years of industry experience, he focuses on building strong, long-term relationships with our customers.",
                image: "/images/wayne-strydom.jpg",
              },
              {
                name: "Sean Johnston",
                position: "Co-Founder",
                bio: "Sean's expertise in operations and quality control ensures that all products meet the highest standards.",
                image: "/images/sean-johnston-updated.jpg",
              },
            ].map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Professional Photo */}
                  <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-md ring-4 ring-[#7F090E]/10">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={`${member.name} - ${member.position} at WS New Horizons`}
                      width={192}
                      height={192}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  {/* Name and Position */}
                  <h3 className="text-2xl font-bold mb-2 text-[#7F090E]">{member.name}</h3>
                  <p className="text-lg text-gray-600 mb-4 font-semibold">{member.position}</p>

                  {/* Bio */}
                  <p className="text-gray-700 leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 text-[#7F090E]">Our Certifications</h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {["FSSC 22000 Version 6", "HACCP Certified", "Halal Certified", "Kosher Certified"].map((cert, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white px-6 py-4 rounded-lg shadow-md flex items-center border border-gray-100"
              >
                <div className="mr-3 text-[#7F090E]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.11"></path>
                    <circle cx="12" cy="8" r="7"></circle>
                  </svg>
                </div>
                <span className="font-medium">{cert}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
