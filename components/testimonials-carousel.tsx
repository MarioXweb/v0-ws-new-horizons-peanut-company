"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { StarRating } from "@/components/ui/star-rating"
import { Button } from "@/components/ui/button"

interface Testimonial {
  id: number
  name: string
  company: string
  rating: number
  text: string
}

interface TestimonialsCarouselProps {
  testimonials?: Testimonial[]
  autoPlay?: boolean
  interval?: number
}

export function TestimonialsCarousel({
  testimonials = [],
  autoPlay = true,
  interval = 5000,
}: TestimonialsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (!autoPlay || !testimonials || testimonials.length <= 1) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, interval)

    return () => clearInterval(timer)
  }, [autoPlay, interval, testimonials])

  const goToNext = () => {
    if (testimonials && testimonials.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }
  }

  const goToPrevious = () => {
    if (testimonials && testimonials.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No testimonials available</p>
      </div>
    )
  }

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="relative h-80 overflow-hidden rounded-xl bg-white shadow-lg">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 p-8 flex flex-col justify-center"
          >
            <Quote className="h-12 w-12 text-[#AD0C12] mb-6 opacity-50" />

            <blockquote className="text-lg text-gray-700 mb-6 italic leading-relaxed">
              "{testimonials[currentIndex].text}"
            </blockquote>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-[#AD0C12] text-lg">{testimonials[currentIndex].name}</h4>
                <p className="text-gray-600">{testimonials[currentIndex].company}</p>
              </div>

              <StarRating rating={testimonials[currentIndex].rating} size="lg" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      {testimonials.length > 1 && (
        <>
          <Button
            onClick={goToPrevious}
            variant="outline"
            size="sm"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white border-gray-200"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            onClick={goToNext}
            variant="outline"
            size="sm"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white border-gray-200"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex ? "bg-[#AD0C12] scale-110" : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
