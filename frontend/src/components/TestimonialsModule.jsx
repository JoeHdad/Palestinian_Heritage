import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TestimonialsModule = ({ testimonials = [], title = "What People Say" }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-rotate testimonials
  useEffect(() => {
    if (isAutoPlaying && testimonials.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
      }, 5000) // Change every 5 seconds

      return () => clearInterval(interval)
    }
  }, [isAutoPlaying, testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
  }

  if (!testimonials || testimonials.length === 0) return null

  const currentTestimonial = testimonials[currentIndex]

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold mb-8 text-center">{title}</h2>

      {/* Carousel Mode */}
      {testimonials.length > 1 && (
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-8 border border-neutral-200 dark:border-neutral-700"
            >
              <div className="text-center">
                {/* Quote icon */}
                <div className="text-6xl text-primary-200 dark:text-primary-800 mb-4">"</div>

                {/* Testimonial text */}
                <blockquote className="text-lg md:text-xl text-neutral-700 dark:text-neutral-300 mb-6 italic leading-relaxed">
                  {currentTestimonial.quote || currentTestimonial.content}
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center">
                  {currentTestimonial.avatar && (
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.author}
                      className="w-16 h-16 rounded-full object-cover mb-4 border-4 border-primary-100 dark:border-primary-900"
                    />
                  )}
                  <cite className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-1">
                    {currentTestimonial.author || currentTestimonial.name}
                  </cite>
                  {currentTestimonial.role && (
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {currentTestimonial.role}
                    </span>
                  )}
                  {currentTestimonial.location && (
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {currentTestimonial.location}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-6 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex
                      ? 'bg-primary-500'
                      : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400 dark:hover:bg-neutral-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Auto-play toggle */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
            >
              {isAutoPlaying ? 'Pause Auto-play' : 'Resume Auto-play'}
            </button>
          </div>
        </div>
      )}

      {/* Grid Mode for single testimonial or alternative layout */}
      {testimonials.length === 1 && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-8 border border-neutral-200 dark:border-neutral-700">
            <div className="text-center">
              <div className="text-6xl text-primary-200 dark:text-primary-800 mb-4">"</div>
              <blockquote className="text-lg md:text-xl text-neutral-700 dark:text-neutral-300 mb-6 italic leading-relaxed">
                {currentTestimonial.quote || currentTestimonial.content}
              </blockquote>
              <div className="flex flex-col items-center">
                {currentTestimonial.avatar && (
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.author}
                    className="w-16 h-16 rounded-full object-cover mb-4 border-4 border-primary-100 dark:border-primary-900"
                  />
                )}
                <cite className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-1">
                  {currentTestimonial.author || currentTestimonial.name}
                </cite>
                {currentTestimonial.role && (
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    {currentTestimonial.role}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TestimonialsModule