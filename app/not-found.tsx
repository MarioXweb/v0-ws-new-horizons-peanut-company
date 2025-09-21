"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft, Phone, Mail } from "lucide-react"
import Image from "next/image"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="relative w-32 h-32 mx-auto mb-8">
            <Image src="/images/WSNH-Logo-New-2025.jpg" alt="WS New Horizons Logo" fill className="object-contain" />
          </div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-8xl font-bold text-[#AD0C12] mb-4"
          >
            404
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl font-bold text-gray-800 mb-4"
          >
            Page Not Found
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-600 mb-8 max-w-md mx-auto"
          >
            Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or you entered the
            wrong URL.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link href="/">
            <Button size="lg" className="bg-[#AD0C12] hover:bg-[#8A0A0F] text-white px-8 py-3 flex items-center gap-2">
              <Home className="h-5 w-5" />
              Go Home
            </Button>
          </Link>

          <Link href="/services">
            <Button
              variant="outline"
              size="lg"
              className="border-[#AD0C12] text-[#AD0C12] hover:bg-[#AD0C12] hover:text-white px-8 py-3 flex items-center gap-2 bg-transparent"
            >
              <ArrowLeft className="h-5 w-5" />
              Our Services
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="border-t border-gray-200 pt-8"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Need Help?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0106016084"
              className="flex items-center gap-2 text-gray-600 hover:text-[#AD0C12] transition-colors"
            >
              <Phone className="h-4 w-4" />
              010 601 6084
            </a>
            <a
              href="mailto:info@wsnh.co.za"
              className="flex items-center gap-2 text-gray-600 hover:text-[#AD0C12] transition-colors"
            >
              <Mail className="h-4 w-4" />
              info@wsnh.co.za
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
