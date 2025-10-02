import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui'

const HeroComponent = ({
  heroData,
  page = 'home',
  backgroundImage,
  backgroundVideo,
  overlayOpacity = 0.5,
  ctaText,
  ctaLink,
  secondaryCtaText,
  secondaryCtaLink
}) => {
  // Palestinian heritage images for home page slideshow
  const heritageImages = [
    'https://picsum.photos/1920/1080?random=16',
    'https://picsum.photos/1920/1080?random=17',
    'https://picsum.photos/1920/1080?random=18',
    'https://picsum.photos/1920/1080?random=19',
    'https://picsum.photos/1920/1080?random=20'
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Auto-rotate images every 3 seconds for home page
  useEffect(() => {
    if (page === 'home') {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % heritageImages.length)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [page, heritageImages.length])

  const getDefaultContent = (page) => {
    const defaults = {
      home: {
        subtitle: 'اكتشف الثقافة الغنية والتاريخ والتقاليد الفلسطينية',
        quote: '"على هذه الأرض ما يستحق الحياة"',
        subQuote: '"فلسطين في القلب"',
        ctaText: 'Discover More',
        backgroundImage: heritageImages[currentImageIndex]
      },
      gaza: {
        title: 'غزة: روح المقاومة',
        subtitle: 'استكشف تاريخ غزة العريق وصمود شعبها',
        quote: '"غزة تتحدى الزمن"',
        subQuote: '"مدينة الأبطال"',
        ctaText: 'تعرف على غزة',
        backgroundImage: 'https://picsum.photos/1920/1080?random=17'
      },
      culture: {
        title: 'الثقافة الفلسطينية',
        subtitle: 'غوص في الفنون والتقاليد والحرف اليدوية الفلسطينية',
        quote: '"الثقافة هي هويتنا"',
        subQuote: '"تراث يعيش في القلوب"',
        ctaText: 'استكشف الثقافة',
        backgroundImage: 'https://picsum.photos/1920/1080?random=18'
      },
      olives: {
        title: 'زيتون فلسطين',
        subtitle: 'رمز السلام والصمود في الأرض المقدسة',
        quote: '"الزيتون يروي قصة الأرض"',
        subQuote: '"شجرة الحياة"',
        ctaText: 'تعرف على الزيتون',
        backgroundImage: 'https://picsum.photos/1920/1080?random=19'
      }
    }
    return defaults[page] || defaults.home
  }

  const defaultContent = getDefaultContent(page)
  const content = heroData ? {
    title: heroData.title || defaultContent.title,
    subtitle: heroData.content?.description || defaultContent.subtitle,
    quote: heroData.quote || defaultContent.quote,
    subQuote: heroData.subQuote || defaultContent.subQuote,
    ctaText: ctaText || heroData.ctaText || defaultContent.ctaText,
    backgroundImage: backgroundImage || heroData.backgroundImage || defaultContent.backgroundImage,
    backgroundVideo: backgroundVideo || heroData.backgroundVideo || defaultContent.backgroundVideo
  } : defaultContent

  const handleCtaClick = () => {
    if (ctaLink) {
      window.location.href = ctaLink
    } else {
      const exploreSection = document.getElementById('explore-palestine')
      if (exploreSection) {
        exploreSection.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleSecondaryCtaClick = () => {
    if (secondaryCtaLink) {
      window.location.href = secondaryCtaLink
    }
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      {content.backgroundVideo ? (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={content.backgroundVideo} type="video/mp4" />
        </video>
      ) : page === 'home' ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heritageImages[currentImageIndex]})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />
        </AnimatePresence>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${content.backgroundImage})` }}
        />
      )}

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {content.title}
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl mb-6 text-neutral-100"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {content.subtitle}
        </motion.p>

        {content.quote && (
          <motion.p
            className="text-2xl md:text-3xl lg:text-4xl mb-4 font-light italic text-accent-200 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {content.quote}
          </motion.p>
        )}

        {content.subQuote && (
          <motion.p
          className="text-base md:text-lg mb-8 italic text-neutral-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {content.subQuote}
          </motion.p>
        )}

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <Button
            variant="primary"
            size="lg"
            onClick={handleCtaClick}
            className="px-8 py-4 text-lg font-semibold"
          >
            {content.ctaText}
          </Button>

          {secondaryCtaText && (
            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryCtaClick}
              className="px-8 py-4 text-lg font-semibold bg-transparent border-white text-white hover:bg-white hover:text-neutral-900"
            >
              {secondaryCtaText}
            </Button>
          )}
        </motion.div>
      </div>

    </section>
  )
}

export default HeroComponent