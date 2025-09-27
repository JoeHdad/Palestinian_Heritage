import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPageContent } from '../store/slices/pageContentSlice'

const HistoricalGallery = ({ images }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Historical Gallery</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <div key={index} className="relative group">
          <img
            src={image.url}
            alt={image.caption}
            className="w-full h-48 object-cover rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 rounded-lg flex items-center justify-center">
            <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">
              {image.caption}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const CulturalHighlights = ({ highlights }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Cultural Highlights</h2>
    <div className="space-y-4">
      {highlights.map((highlight, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
          <h3 className="text-xl font-semibold mb-2 text-blue-600">{highlight.title}</h3>
          <p className="text-gray-700">{highlight.description}</p>
        </div>
      ))}
    </div>
  </div>
)

const GazaPage = () => {
  const dispatch = useDispatch()
  const { content, loading, error } = useSelector((state) => state.pageContent)

  useEffect(() => {
    dispatch(fetchPageContent('gaza'))
  }, [dispatch])

  const gazaBlocks = content.gaza || []

  if (loading) return <div className="text-center py-8">Loading...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>

  const galleryBlock = gazaBlocks.find(block => block.title === 'Historical Gallery')
  const highlightsBlock = gazaBlocks.find(block => block.title === 'Cultural Highlights')

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Gaza Heritage</h1>

      <HistoricalGallery images={galleryBlock?.content?.images || []} />

      <CulturalHighlights highlights={highlightsBlock?.content?.highlights || []} />
    </div>
  )
}

export default GazaPage