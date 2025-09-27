import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPageContent } from '../store/slices/pageContentSlice'

const EconomicImpact = ({ stats }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Economic Impact</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{stat.value}</div>
          <h3 className="text-lg font-semibold mb-2">{stat.label}</h3>
          <p className="text-gray-600 text-sm">{stat.description}</p>
        </div>
      ))}
    </div>
  </div>
)

const SymbolicImagery = ({ images }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Symbolic Imagery</h2>
    <div className="space-y-8">
      {images.map((image, index) => (
        <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-6`}>
          <img
            src={image.url}
            alt={image.caption}
            className="w-full md:w-1/2 h-64 object-cover rounded-lg shadow-md"
          />
          <div className="w-full md:w-1/2">
            <p className="text-lg text-gray-700 italic">{image.caption}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const OliveGrovesPage = () => {
  const dispatch = useDispatch()
  const { content, loading, error } = useSelector((state) => state.pageContent)

  useEffect(() => {
    dispatch(fetchPageContent('olives'))
  }, [dispatch])

  const olivesBlocks = content.olives || []

  if (loading) return <div className="text-center py-8">Loading...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>

  const economicBlock = olivesBlocks.find(block => block.title === 'Economic Impact')
  const imageryBlock = olivesBlocks.find(block => block.title === 'Symbolic Imagery')

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Olive Groves</h1>

      <EconomicImpact stats={economicBlock?.content?.stats || []} />

      <SymbolicImagery images={imageryBlock?.content?.images || []} />
    </div>
  )
}

export default OliveGrovesPage