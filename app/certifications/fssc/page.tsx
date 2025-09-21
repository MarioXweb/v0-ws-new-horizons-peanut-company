"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function FSSCCertificationPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-md">FSSC 22000 Version 6 Certification</h1>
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
              <Image src="/certs/fssc.png" alt="FSSC 22000 Version 6 Certification" fill className="object-contain" />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                A globally recognized food safety certification ensuring the integrity and safety of our food
                manufacturing system.
              </p>

              <p className="text-lg leading-relaxed mb-6">
                FSSC 22000 is a robust food safety management system that provides a framework for effectively managing
                food safety responsibilities. The certification demonstrates our commitment to producing safe food
                products through the implementation of effective hazard control measures.
              </p>

              <p className="text-lg leading-relaxed mb-6">
                Version 6 of the certification incorporates the latest industry standards and best practices, ensuring
                that our processes meet the highest international benchmarks for food safety management.
              </p>

              <p className="text-lg leading-relaxed">
                By maintaining this certification, we ensure that our products are manufactured under strict controls
                that minimize food safety risks and comply with regulatory requirements.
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
