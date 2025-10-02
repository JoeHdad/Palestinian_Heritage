import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPageContent } from '../store/slices/pageContentSlice'
import { fetchCities, setSelectedCity } from '../store/slices/citiesSlice'
import GazaMapComponent from '../components/GazaMapComponent'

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

const CitySidebar = ({ cities, selectedCity, onCitySelect }) => (
  <div className="w-80 bg-white shadow-lg rounded-lg p-4 h-fit">
    <h2 className="text-xl font-bold mb-4">Gaza Strip Cities</h2>
    <div className="space-y-2">
      {cities.map((city) => (
        <button
          key={city.id}
          onClick={() => onCitySelect(city)}
          className={`w-full text-left p-3 rounded-lg transition-colors ${
            selectedCity && selectedCity.id === city.id
              ? 'bg-blue-100 border-blue-300 border'
              : 'hover:bg-gray-100'
          }`}
        >
          <h3 className="font-semibold text-blue-600">{city.name}</h3>
          <p className="text-sm text-gray-600">Population: {city.population.toLocaleString()}</p>
          <p className="text-sm text-gray-600">Area: {city.area} km²</p>
        </button>
      ))}
    </div>
  </div>
)

const GazaPage = () => {
  const dispatch = useDispatch()
  const { content, loading: pageLoading, error: pageError } = useSelector((state) => state.pageContent)
  const { cities, selectedCity, loading: citiesLoading, error: citiesError } = useSelector((state) => state.cities)

  // Gaza cities to display
  const gazaCityNames = ['Gaza City', 'Khan Younis', 'Rafah', 'Deir al-Balah', 'Beit Lahia', 'Beit Hanoun']

  useEffect(() => {
    dispatch(fetchPageContent('gaza'))
    dispatch(fetchCities())
  }, [dispatch])

  const handleCityClick = (city) => {
    dispatch(setSelectedCity(city))
  }

  // Filter cities to only Gaza cities
  const gazaCities = cities.filter(city => gazaCityNames.includes(city.name))

  const gazaBlocks = content.gaza || []

  if (pageLoading || citiesLoading) return <div className="text-center py-8">Loading...</div>
  if (pageError || citiesError) return <div className="text-center py-8 text-red-500">Error: {pageError || citiesError}</div>

  const galleryBlock = gazaBlocks.find(block => block.title === 'Historical Gallery')
  const highlightsBlock = gazaBlocks.find(block => block.title === 'Cultural Highlights')

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Gaza</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
        <div className="lg:col-span-1">
          <CitySidebar
            cities={gazaCities}
            selectedCity={selectedCity}
            onCitySelect={handleCityClick}
          />
        </div>
        <div className="lg:col-span-3">
          <GazaMapComponent
            cities={gazaCities}
            selectedCity={selectedCity}
            onCityClick={handleCityClick}
          />
        </div>
      </div>

      <HistoricalGallery images={galleryBlock?.content?.images || []} />

      <CulturalHighlights highlights={highlightsBlock?.content?.highlights || []} />
    </div>
  )
}

export default GazaPage