import { useNavigate } from 'react-router-dom'

const CityCard = ({ city, onClose }) => {
  const navigate = useNavigate()

  if (!city) return null

  const handleExploreMore = () => {
    navigate(`/blogs?cityId=${city.id}&cityName=${encodeURIComponent(city.name)}`)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-gray-800">{city.name}</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-gray-700">Population</h3>
          <p className="text-gray-600">{city.population.toLocaleString()}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700">History</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{city.history}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700">Culture</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{city.culture}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700">Location</h3>
          <p className="text-gray-600 text-sm">
            {city.latitude.toFixed(4)}, {city.longitude.toFixed(4)}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={handleExploreMore}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Explore More
        </button>
      </div>
    </div>
  )
}

export default CityCard