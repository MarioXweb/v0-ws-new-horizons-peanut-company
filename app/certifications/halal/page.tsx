"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function HalalCertificationPage() {
  return (
    <main className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative py-16 px-6 bg-[#7F090E] text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-md">Halal Certification</h1>
          </motion.div>
        </div>
      </section>

      {/* Certificate Content */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="mb-12 h-64 w-full relative">
              <Image src="/certs/halal.png" alt="Halal Certification" fill className="object-contain" />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                Certifies that our products are prepared in accordance with Islamic dietary laws and are suitable for
                Muslim consumers.
              </p>

              <p className="text-lg leading-relaxed mb-6">
                Halal certification ensures that our products and production processes comply with Islamic law. This
                includes verification that our ingredients, processing aids, and production facilities meet strict halal
                requirements.
              </p>

              <p className="text-lg leading-relaxed mb-6">
                The certification process involves thorough inspection of our facilities, ingredients, and manufacturing
                processes by qualified halal auditors to ensure compliance with Islamic dietary laws.
              </p>

              <p className="text-lg leading-relaxed">
                By maintaining halal certification, we demonstrate our commitment to serving the diverse needs of our
                customers and ensuring that our products are accessible to Muslim consumers worldwide.
              </p>
            </div>

            <div className="mt-12">
              <Link href="/#certifications">
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Certifications
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
