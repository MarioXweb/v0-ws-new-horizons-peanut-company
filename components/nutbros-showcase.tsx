"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Mail, ExternalLink, Star, Package, Award } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NutbrosShowcase() {
  const products = [
    {
      name: "Smooth Peanut Butter",
      description: "Premium smooth peanut butter with rich, creamy texture",
      image: "/images/nut-bros-smooth.png",
      features: ["100% Natural", "No Preservatives", "Rich & Creamy"],
    },
    {
      name: "Flavored Peanut Packets",
      description: "Delicious roasted peanuts with various seasonings",
      image: "/images/nut-bros-flavoured-packets-new.png",
      features: ["Multiple Flavors", "Perfectly Roasted", "Premium Quality"],
    },
  ]

  const achievements = [
    { icon: Package, label: "Products Produced", value: "10,000+" },
    { icon: Star, label: "Customer Rating", value: "4.9/5" },
    { icon: Award, label: "Years Partnership", value: "3+" },
  ]

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#AD0C12]/10 text-[#AD0C12] px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="h-4 w-4" />
            Client Showcase
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#AD0C12] mb-4">Nutbros</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            A trusted client proudly produced by WS New Horizons. Discover their premium peanut products crafted with
            our expertise and quality standards.
          </p>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center bg-white rounded-xl p-6 shadow-md">
              <achievement.icon className="h-8 w-8 text-[#AD0C12] mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-800 mb-1">{achievement.value}</div>
              <div className="text-gray-600 text-sm">{achievement.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
                type: "spring",
                stiffness: 100,
              }}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-80 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
                <motion.div whileHover={{ scale: 1.05, rotate: 1 }} transition={{ duration: 0.3 }} className="relative">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={280}
                    height={280}
                    className="object-contain drop-shadow-lg"
                  />
                </motion.div>

                {/* Floating badge */}
                <div className="absolute top-4 right-4 bg-[#AD0C12] text-white px-3 py-1 rounded-full text-xs font-medium">
                  Premium
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#AD0C12] mb-2 group-hover:text-[#8A0A0F] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-[#AD0C12] to-[#8A0A0F] rounded-2xl p-8 text-white text-center"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">📩 Interested in the Nutbros brand?</h3>
            <p className="text-lg opacity-90 mb-6">
              Get in touch with Nutbros directly for product inquiries, wholesale opportunities, or partnership
              discussions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="mailto:info@nutbros.co.za"
                className="flex items-center gap-2 bg-white text-[#AD0C12] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <Mail className="h-5 w-5" />
                info@nutbros.co.za
              </a>

              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#AD0C12] bg-transparent"
                onClick={() => window.open("mailto:info@nutbros.co.za", "_blank")}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Contact Nutbros
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Partnership Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6"
        >
          <p className="text-blue-800 font-medium">
            <strong>Partnership Success:</strong> Nutbros represents the quality and reliability that WS New Horizons
            brings to every client relationship. We're proud to support their growth with our premium processing
            services.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
