"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMobile } from "@/hooks/use-mobile"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const isMobile = useMobile()
  const pathname = usePathname()
  const router = useRouter()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close menu when switching from mobile to desktop
  useEffect(() => {
    if (!isMobile && isOpen) {
      setIsOpen(false)
    }
  }, [isMobile, isOpen])

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Request a Quote", href: "/quote" },
  ]

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    router.push(href)
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  return (
    <>
      {/* Logo Section - Scrolls with page */}
      <div className="w-full bg-white py-12 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <Link href="/" className="block" onClick={() => handleNavClick("/")}>
              <div className="w-full max-w-[500px] mx-auto">
                <Image
                  src="/images/WSNH-Logo-New-2025.jpg"
                  alt="WS New Horizons Logo"
                  width={600}
                  height={240}
                  className="object-contain w-full h-auto"
                  priority
                />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Section - Enhanced Sticky with Shrink Effect */}
      <header
        className={`sticky top-0 z-50 w-full bg-white border-b border-gray-200 transition-all duration-300 ${
          isScrolled ? "shadow-lg py-2" : "shadow-sm py-4"
        }`}
      >
        <div className="container mx-auto px-4">
          {/* Desktop Navigation - Enhanced with Red Underline Animation */}
          <div className="hidden md:block">
            <nav className="flex justify-center items-center space-x-8">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className={`text-lg font-semibold transition-all duration-300 cursor-pointer py-2 relative ${
                      isActive(item.href) ? "text-[#AD0C12]" : "text-gray-800 hover:text-[#AD0C12]"
                    }`}
                  >
                    {item.name}
                    {/* Red underline animation */}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#AD0C12] transition-all duration-300 ${
                        isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </nav>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-800 hover:text-[#AD0C12] transition-colors duration-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="mr-2">{isOpen ? "Close" : "Menu"}</span>
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <nav className="flex flex-col items-center py-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`w-full text-center py-3 text-lg font-semibold transition-colors duration-300 cursor-pointer ${
                    isActive(item.href) ? "text-[#AD0C12]" : "text-gray-800 hover:text-[#AD0C12]"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
