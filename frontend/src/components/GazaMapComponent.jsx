import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'

// Component to control map center and zoom
const MapController = ({ selectedCity }) => {
  const map = useMap()

  useEffect(() => {
    if (selectedCity) {
      map.flyTo([selectedCity.latitude, selectedCity.longitude], 12, {
        duration: 1.5
      })
    }
  }, [selectedCity, map])

  return null
}

const GazaMapComponent = ({ cities, selectedCity, onCityClick }) => {
  // Default center on Gaza Strip
  const defaultCenter = [31.4, 34.4]
  const defaultZoom = 10

  return (
    <div className="h-96 w-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <MapController selectedCity={selectedCity} />
        {cities.map((city) => (
          <Marker
            key={city.id}
            position={[city.latitude, city.longitude]}
            zIndexOffset={selectedCity && selectedCity.id === city.id ? 1000 : 0}
            eventHandlers={{
              click: () => onCityClick(city),
            }}
          >
            <Tooltip>{city.name}</Tooltip>
            <Popup maxWidth={400} maxHeight={300}>
              <div className="p-4">
                <h3 className="font-bold text-xl mb-2">{city.name}</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Population:</strong> {city.population.toLocaleString()}</p>
                  <p><strong>Area:</strong> {city.area} km²</p>
                  <p><strong>History:</strong> {city.history.substring(0, 150)}...</p>
                  <p><strong>Culture:</strong> {city.culture.substring(0, 150)}...</p>
                  {city.landmarks && city.landmarks.length > 0 && (
                    <div>
                      <strong>Key Landmarks:</strong>
                      <ul className="mt-1 space-y-1">
                        {city.landmarks.slice(0, 2).map((landmark, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <img
                              src={landmark.image}
                              alt={landmark.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <p className="font-semibold">{landmark.name}</p>
                              <p className="text-xs text-gray-600">{landmark.description.substring(0, 50)}...</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <button
                  className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
                  onClick={() => onCityClick(city)}
                >
                  View Full Profile
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default GazaMapComponent