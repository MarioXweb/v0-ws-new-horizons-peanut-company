"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Send, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function QuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState<null | { success: boolean; message: string }>(null)
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  const productOptions = [
    { id: "raw", label: "Raw Peanuts" },
    { id: "roasted", label: "Roasted Peanuts" },
    { id: "blanched", label: "Blanched Peanuts" },
    { id: "peanut-butter", label: "Peanut Butter" },
    { id: "processing", label: "Processing Services" },
    { id: "own-brand", label: "Own Brand Enquiry" },
  ]

  const handleProductChange = (productId: string, checked: boolean) => {
    if (checked) {
      setSelectedProducts([...selectedProducts, productId])
    } else {
      setSelectedProducts(selectedProducts.filter((id) => id !== productId))
    }
  }

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Check if at least one product is selected
    if (selectedProducts.length === 0) {
      setFormStatus({
        success: false,
        message: "⚠️ Please select at least one product before submitting.",
      })
      return
    }

    setIsSubmitting(true)
    setFormStatus(null)

    const form = e.currentTarget
    const formData = new FormData(form)

    // Add selected products to form data
    formData.append("products", selectedProducts.join(", "))

    // Add subject line
    formData.append("_subject", "Quote Request – WS New Horizons")

    try {
      const response = await fetch("https://formspree.io/f/xvgblwrv", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        setFormStatus({
          success: true,
          message: "🥜 Thank you! Your quote request has been received. Our sales team will contact you soon.",
        })
        form.reset()
      } else {
        setFormStatus({
          success: false,
          message: "❌ Oops! Something went wrong. Please try again or contact us directly.",
        })
      }
    } catch (error) {
      setFormStatus({
        success: false,
        message: "❌ Oops! Something went wrong. Please try again or contact us directly.",
      })
    } finally {
      setIsSubmitting(false)
      setSelectedProducts([]) // Move this AFTER setting the success message
    }
  }

  return (
    <main className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[500px]">
        <div className="absolute inset-0">
          <Image src="/images/behind-logo.jpg" alt="Premium Peanuts Background" fill className="object-cover" />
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
              Request a Quote
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-white drop-shadow-md"
            >
              Get a personalized quote for our premium peanut products and services. Our sales team will respond within
              24 hours.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            >
              <div className="mb-6">
                <Link href="/">
                  <Button variant="ghost" className="mb-4 p-0 h-auto text-[#AD0C12] hover:text-[#8A0A0F]">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
                <h2 className="text-2xl font-bold text-[#AD0C12]">Quote Request Form</h2>
                <p className="text-gray-600 mt-2">Fill out the details below and we'll get back to you soon.</p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    className="w-full"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    className="w-full"
                    required
                  />
                </div>

                {/* Contact Number */}
                <div>
                  <label htmlFor="contact" className="block text-sm font-medium mb-2">
                    Contact Number *
                  </label>
                  <Input
                    id="contact"
                    type="tel"
                    name="contact"
                    placeholder="Enter your contact number"
                    className="w-full"
                    required
                  />
                </div>

                {/* Products */}
                <div>
                  <label className="block text-sm font-medium mb-3">Products of Interest *</label>
                  <p className="text-xs text-gray-500 mb-3">Select one or more products you're interested in:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {productOptions.map((product) => (
                      <div key={product.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={product.id}
                          checked={selectedProducts.includes(product.id)}
                          onCheckedChange={(checked) => handleProductChange(product.id, checked as boolean)}
                        />
                        <label
                          htmlFor={product.id}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {product.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Estimated Quantity - Make Required */}
                <div>
                  <label htmlFor="quantity" className="block text-sm font-medium mb-2">
                    Estimated Quantity *
                  </label>
                  <Input
                    id="quantity"
                    type="text"
                    name="quantity"
                    placeholder="e.g., 1000kg, 5 tons, 500 units"
                    className="w-full"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Please specify units (kg, tons, units, etc.)</p>
                </div>

                {/* Destination - Make Required */}
                <div>
                  <label htmlFor="destination" className="block text-sm font-medium mb-2">
                    Destination *
                  </label>
                  <Input
                    id="destination"
                    type="text"
                    name="destination"
                    placeholder="e.g., Johannesburg, Cape Town, Export to Nigeria"
                    className="w-full"
                    required
                  />
                </div>

                {/* Additional Requirements */}
                <div>
                  <label htmlFor="requirements" className="block text-sm font-medium mb-2">
                    Additional Requirements
                  </label>
                  <Textarea
                    id="requirements"
                    name="requirements"
                    placeholder="Any specific requirements, packaging needs, delivery timeline, etc."
                    className="w-full h-24"
                  />
                </div>

                {/* Submit Button */}
                <div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#AD0C12] hover:bg-[#8A0A0F] text-white py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending Request...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Quote Request
                      </>
                    )}
                  </Button>

                  {/* Only show product selection error if form hasn't been successfully submitted */}
                  {selectedProducts.length === 0 && !formStatus?.success && (
                    <p className="text-sm text-red-500 mt-2 font-medium">
                      ⚠️ Please select at least one product to continue.
                    </p>
                  )}
                </div>

                {/* Status Message */}
                {formStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className={`p-4 rounded-lg text-sm flex items-start gap-3 ${
                      formStatus.success
                        ? "text-green-700 bg-green-50 border border-green-200"
                        : "text-red-700 bg-red-50 border border-red-200"
                    }`}
                  >
                    {formStatus.success && <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />}
                    <span>{formStatus.message}</span>
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Contact Info */}
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-[#AD0C12] mb-4">Need Help?</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">Sales Team</h4>
                    <a href="mailto:sales@wsnh.co.za" className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors">
                      sales@wsnh.co.za
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">General Inquiries</h4>
                    <a href="tel:0106016084" className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors">
                      010 601 6084
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">WhatsApp</h4>
                    <a
                      href="https://wa.me/27619349129"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors"
                    >
                      061 934 9129
                    </a>
                  </div>
                </div>
              </div>

              {/* What to Expect */}
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold text-[#AD0C12] mb-4">What to Expect</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#AD0C12] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Quick Response</h4>
                      <p className="text-gray-600 text-sm">Our sales team will contact you within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#AD0C12] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Detailed Quote</h4>
                      <p className="text-gray-600 text-sm">Receive a comprehensive quote with pricing and terms</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#AD0C12] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Sample Available</h4>
                      <p className="text-gray-600 text-sm">Request samples to test our premium quality</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold text-[#AD0C12] mb-4">Quality Assured</h3>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="text-xs">
                    <div className="font-semibold text-gray-800">FSSC 22000</div>
                    <div className="text-gray-600">Version 6</div>
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-gray-800">Halal</div>
                    <div className="text-gray-600">Certified</div>
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-gray-800">Kosher</div>
                    <div className="text-gray-600">Certified</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
