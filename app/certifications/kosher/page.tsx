"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function KosherCertificationPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-md">Kosher Certification</h1>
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
              <Image src="/certs/kosher.png" alt="Kosher Certification" fill className="object-contain" />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                Verifies that our products meet the requirements of Jewish dietary laws and kosher standards.
              </p>

              <p className="text-lg leading-relaxed mb-6">
                Kosher certification confirms that our products comply with the complex requirements of kashrut, the
                Jewish dietary laws. This certification involves regular inspections of our facilities and ingredients
                by qualified rabbinical authorities.
              </p>

              <p className="text-lg leading-relaxed mb-6">
                The certification process examines every aspect of our production, from raw materials to processing
                methods, ensuring that all components meet kosher standards. Our kosher certification indicates that our
                products are suitable for consumers who observe kosher dietary laws.
              </p>

              <p className="text-lg leading-relaxed">
                By maintaining kosher certification, we demonstrate our commitment to quality, purity, and meeting the
                diverse dietary needs of our customers around the world.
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
