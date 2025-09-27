import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPageContent } from '../store/slices/pageContentSlice'

const TraditionCards = ({ traditions }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Cultural Traditions</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {traditions.map((tradition, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
          <img
            src={tradition.image}
            alt={tradition.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">{tradition.name}</h3>
            <p className="text-gray-700">{tradition.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const MediaGallery = ({ media }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Media Gallery</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {media.map((item, index) => (
        <div key={index} className="relative group">
          <img
            src={item.url}
            alt={item.caption}
            className="w-full h-48 object-cover rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 rounded-lg flex items-center justify-center">
            <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold text-center px-4">
              {item.caption}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const CulturesPage = () => {
  const dispatch = useDispatch()
  const { content, loading, error } = useSelector((state) => state.pageContent)

  useEffect(() => {
    dispatch(fetchPageContent('culture'))
  }, [dispatch])

  const cultureBlocks = content.culture || []

  if (loading) return <div className="text-center py-8">Loading...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>

  const traditionBlock = cultureBlocks.find(block => block.title === 'Tradition Cards')
  const mediaBlock = cultureBlocks.find(block => block.title === 'Media Gallery')

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Palestinian Culture</h1>

      <TraditionCards traditions={traditionBlock?.content?.traditions || []} />

      <MediaGallery media={mediaBlock?.content?.media || []} />
    </div>
  )
}

export default CulturesPage