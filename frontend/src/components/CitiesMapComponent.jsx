import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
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

const CitiesMapComponent = ({ cities, selectedCity, onCityClick }) => {
  // Default center on Palestine region
  const defaultCenter = [31.8, 35.0]
  const defaultZoom = 8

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
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg">{city.name}</h3>
                <p className="text-sm text-gray-600">Population: {city.population.toLocaleString()}</p>
                <p className="text-sm mt-2">{city.culture.substring(0, 100)}...</p>
                <button
                  className="mt-2 bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                  onClick={() => onCityClick(city)}
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default CitiesMapComponent