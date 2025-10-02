import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPageContent } from '../store/slices/pageContentSlice'
import HeroComponent from '../components/HeroComponent'
import QuickAccessCards from '../components/QuickAccessCards'
import MediaGallery from '../components/MediaGallery'
import InteractiveTimeline from '../components/InteractiveTimeline'
import TestimonialsModule from '../components/TestimonialsModule'
import ContactForm from '../components/ContactForm'

const HomePage = () => {
  const dispatch = useDispatch()
  const { content, loading, error } = useSelector((state) => state.pageContent)

  useEffect(() => {
    dispatch(fetchPageContent('home'))
  }, [dispatch])

  const homeBlocks = content.home || []
  const heroBlock = homeBlocks.find(block => block.block_type === 'hero')
  const sectionBlocks = homeBlocks.filter(block => block.block_type === 'section')
  const mediaBlocks = homeBlocks.filter(block => block.block_type === 'media')
  const timelineBlocks = homeBlocks.filter(block => block.block_type === 'timeline')
  const testimonialBlocks = homeBlocks.filter(block => block.block_type === 'testimonial')
  const contactBlocks = homeBlocks.filter(block => block.block_type === 'contact')

  if (loading) return <div className="text-center py-8">Loading...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>

  return (
    <div>
      <HeroComponent heroData={heroBlock} page="home" />

      <div className="container mx-auto px-4 py-8">
        <QuickAccessCards cardsData={sectionBlocks.map(block => ({
          title: block.title,
          description: block.content?.description || '',
          image: block.content?.image
        }))} />

        {/* Media Galleries */}
        {mediaBlocks.map((block, index) => (
          <MediaGallery
            key={index}
            images={block.content?.images || []}
            title={block.title}
          />
        ))}

        {/* Timelines */}
        {timelineBlocks.map((block, index) => (
          <InteractiveTimeline
            key={index}
            events={block.content?.events || []}
            title={block.title}
          />
        ))}

        {/* Testimonials */}
        {testimonialBlocks.map((block, index) => (
          <TestimonialsModule
            key={index}
            testimonials={block.content?.testimonials || []}
            title={block.title}
          />
        ))}

        {/* Contact Forms */}
        {contactBlocks.map((block, index) => (
          <ContactForm
            key={index}
            title={block.title}
            subtitle={block.content?.subtitle}
          />
        ))}
      </div>
    </div>
  )
}

export default HomePage