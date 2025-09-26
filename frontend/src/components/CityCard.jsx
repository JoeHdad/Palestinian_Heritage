const CityCard = ({ city, blogs, onClose }) => {
  if (!city) return null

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

        {blogs && blogs.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Related Blogs</h3>
            <div className="space-y-2">
              {blogs.slice(0, 3).map((blog) => (
                <div key={blog.id} className="border-l-4 border-blue-500 pl-3">
                  <h4 className="font-medium text-gray-800">{blog.title}</h4>
                  <p className="text-sm text-gray-600 line-clamp-2">{blog.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CityCard