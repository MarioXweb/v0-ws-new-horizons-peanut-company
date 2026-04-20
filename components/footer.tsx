"use client"

import Link from "next/link"
import { Facebook, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/27619349129", "_blank")
  }

  const handleSalesEmailClick = () => {
    window.open("mailto:sales@wsnh.co.za", "_blank")
  }

  const handleEmailClick = () => {
    window.open("mailto:info@wsnh.co.za", "_blank")
  }

  const handleAddressClick = () => {
    window.open("https://www.google.com/maps/dir//10+Nicholls+Street,+Chamdor,+Krugersdorp", "_blank")
  }

  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">WS New Horizons</h3>
            <p className="text-gray-400">Premium peanut processing since 2016, delivering quality and innovation.</p>

            {/* Updated Facebook Link */}
            <div className="pt-2">
              <a
                href="https://www.facebook.com/profile.php?id=61581391975801"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={20} className="text-white" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
            <ul className="space-y-2">
              {["Peanut Butter Production", "Roasting", "Blanching", "Trading"].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-[#AD0C12] flex-shrink-0 mt-0.5" />
                <button
                  onClick={handleAddressClick}
                  className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300 hover:underline text-left"
                >
                  10 Nicholls Street, Chamdor, Krugersdorp
                </button>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5 text-[#AD0C12]" />
                <a
                  href="tel:0106016084"
                  className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300 hover:underline"
                >
                  010 601 6084 (Info)
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-[#AD0C12]" />
                <button
                  onClick={handleSalesEmailClick}
                  className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300 hover:underline"
                >
                  sales@wsnh.co.za
                </button>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-[#AD0C12]" />
                <button
                  onClick={handleEmailClick}
                  className="text-gray-400 hover:text-[#AD0C12] transition-colors duration-300 hover:underline"
                >
                  info@wsnh.co.za
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; 2016–{new Date().getFullYear()} WS New Horizons (Pty) Ltd. All rights reserved. | Designed by{" "}
            <a
              href="https://marioxwebsolutions.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AD0C12] hover:text-[#8A0A0F] transition-colors duration-300 hover:underline"
            >
              Mario X Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
