import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCities, setSelectedCity, clearSelectedCity } from '../store/slices/citiesSlice'
import CitiesMapComponent from '../components/CitiesMapComponent'
import CityCard from '../components/CityCard'

const CitiesPage = () => {
  const dispatch = useDispatch()
  const { cities, selectedCity, loading, error } = useSelector((state) => state.cities)

  useEffect(() => {
    if (cities.length === 0) {
      dispatch(fetchCities())
    }
  }, [dispatch, cities.length])

  const handleCityClick = (city) => {
    dispatch(setSelectedCity(city))
  }

  const handleCloseCard = () => {
    dispatch(clearSelectedCity())
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading cities...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          Error loading cities: {error}
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Palestinian Cities</h1>

      {/* Split View Layout */}
      <div className={`flex gap-6 transition-all duration-300 ${selectedCity ? 'flex-col lg:flex-row' : ''}`}>
        {/* Map Section */}
        <div className={`${selectedCity ? 'lg:w-1/2 w-full' : 'w-full'} mb-6 lg:mb-0`}>
          <CitiesMapComponent cities={cities} selectedCity={selectedCity} onCityClick={handleCityClick} />
        </div>

        {/* City Details Section */}
        {selectedCity && (
          <div className="lg:w-1/2 w-full">
            <div className="sticky top-4">
              <CityCard
                city={selectedCity}
                onClose={handleCloseCard}
              />
            </div>
          </div>
        )}
      </div>

      {/* All Cities Grid - Only show when no city is selected */}
      {!selectedCity && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">All Cities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cities.map((city) => (
              <div
                key={city.id}
                className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleCityClick(city)}
              >
                <h3 className="font-bold text-lg mb-2">{city.name}</h3>
                <p className="text-gray-600 text-sm mb-2">
                  Population: {city.population.toLocaleString()}
                </p>
                <p className="text-gray-700 text-sm line-clamp-3">
                  {city.culture.substring(0, 100)}...
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CitiesPage