"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState<null | { success: boolean; message: string }>(null)

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/27619349129", "_blank")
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

  const handleBallitoAddressClick = () => {
    window.open("https://www.google.com/maps/dir//Office+A8,+59+Basil+Hulett+Drive,+Salt+Rock,+Ballito,+4391", "_blank")
  }

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus(null)

    const form = e.currentTarget
    const formData = new FormData(form)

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
          message: "🥜 Thank you for your message! We'll get back to you soon.",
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
        message: "❌ Network error. Please check your connection and try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative w-full h-[600px]">
        <div className="absolute inset-0">
          <Image
            src="/images/behind-logo.jpg"
            alt="Contact WS New Horizons - Peanut Butter Manufacturer"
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
              Contact Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-white drop-shadow-md"
            >
              Have questions about our peanut butter manufacturing or bulk supply? We'd love to hear from you. Reach out
              using the contact information below or fill out the form.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <h2 className="text-3xl font-bold mb-8 text-[#AD0C12]">Get in Touch</h2>

              {/* Contact Cards */}
              <div className="space-y-6">
                {/* Our Offices Card */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-[#AD0C12] mr-4 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-4">Our Offices</h3>
                      <div className="space-y-4">
                        {/* Main Office & Factory */}
                        <div>
                          <p className="font-medium text-gray-800 text-sm mb-1">Main Office & Factory:</p>
                          <button
                            onClick={handleAddressClick}
                            className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors duration-300 hover:underline flex items-center group text-left text-sm"
                          >
                            10 Nicholls Street, Chamdor, Krugersdorp
                            <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        </div>
                        {/* Durban Ballito Office */}
                        <div>
                          <p className="font-medium text-gray-800 text-sm mb-1">Durban Ballito Office:</p>
                          <button
                            onClick={handleBallitoAddressClick}
                            className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors duration-300 hover:underline flex items-center group text-left text-sm"
                          >
                            Office A8, 59 Basil Hulett Drive, Salt Rock, Ballito, 4391
                            <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-500 text-sm mt-3">Click for directions</p>
                    </div>
                  </div>
                </div>

                {/* General Info Phone Card */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-[#AD0C12] mr-4 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">General Information</h3>
                      <a
                        href="tel:0106016084"
                        className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors duration-300 hover:underline"
                      >
                        010 601 6084
                      </a>
                      <p className="text-gray-500 text-sm mt-1">Call for general inquiries</p>
                    </div>
                  </div>
                </div>

                {/* Sales Team Card */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <MessageCircle className="h-6 w-6 text-[#AD0C12] mr-4 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">Sales Team</h3>
                      <div className="space-y-2">
                        <button
                          onClick={handleSalesEmailClick}
                          className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors duration-300 hover:underline flex items-center group"
                        >
                          sales@wsnh.co.za
                          <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <button
                          onClick={handleWhatsAppClick}
                          className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors duration-300 hover:underline flex items-center group"
                        >
                          061 934 9129 (WhatsApp)
                          <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">Contact our sales team directly</p>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-[#AD0C12] mr-4 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">Email</h3>
                      <button
                        onClick={handleEmailClick}
                        className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors duration-300 hover:underline flex items-center group"
                      >
                        info@wsnh.co.za
                        <ExternalLink className="h-4 w-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                      <p className="text-gray-500 text-sm mt-1">Send us an email</p>
                    </div>
                  </div>
                </div>

                {/* Business Hours Card */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <div className="flex items-start">
                    <Clock className="h-6 w-6 text-[#AD0C12] mr-4 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">Business Hours</h3>
                      <div className="space-y-1">
                        <p className="text-gray-600">Monday - Friday: 7:00 AM - 4:00 PM</p>
                        <p className="text-gray-600">Saturday - Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  onClick={handleWhatsAppClick}
                  className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </Button>
                <Button
                  onClick={handleEmailClick}
                  variant="outline"
                  className="border-[#AD0C12] text-[#AD0C12] hover:bg-[#AD0C12] hover:text-white flex items-center gap-2 bg-transparent"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
            >
              <h2 className="text-2xl font-bold mb-6 text-[#AD0C12]">General Enquiries</h2>

              {/* Formspree Contact Form */}
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Your Name *
                  </label>
                  <Input id="name" type="text" name="name" placeholder="Enter your name" className="w-full" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Your Email *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1">
                    Phone Number (Optional)
                  </label>
                  <Input id="phone" type="tel" name="phone" placeholder="Enter your phone number" className="w-full" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-1">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="What's this about?"
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="How can we help you?"
                    className="w-full h-32"
                    required
                  />
                </div>
                <div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#AD0C12] hover:bg-[#8A0A0F] text-white"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>

                  {/* Status Message with Fade-in Animation */}
                  {formStatus && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className={`mt-4 p-3 rounded-lg text-sm ${
                        formStatus.success
                          ? "text-green-700 bg-green-50 border border-green-200"
                          : "text-red-700 bg-red-50 border border-red-200"
                      }`}
                    >
                      {formStatus.message}
                    </motion.div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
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
