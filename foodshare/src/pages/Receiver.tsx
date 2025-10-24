import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { readListings } from '../storage'
import type { FoodListing } from '../types'
import { useEffect, useMemo, useState } from 'react'

// Fix default icon paths when bundling
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

const DefaultIcon = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
})
L.Marker.prototype.options.icon = DefaultIcon

function geocodeTextToCoords(text: string): [number, number] {
  // Mock geocoding: generate pseudo-random but consistent coordinates
  let hash = 0
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) | 0
  const baseLat = 37.7749 // SF-ish
  const baseLng = -122.4194
  const lat = baseLat + ((hash % 1000) / 1000) * 0.1
  const lng = baseLng + (((hash / 1000) % 1000) / 1000) * 0.1
  return [lat, lng]
}

export default function Receiver() {
  const [listings, setListings] = useState<FoodListing[]>([])

  useEffect(() => {
    const ls = readListings().map(l => {
      if (l.lat && l.lng) return l
      const [lat, lng] = geocodeTextToCoords(l.locationText)
      return { ...l, lat, lng }
    })
    setListings(ls)
  }, [])

  const center = useMemo(() => {
    if (listings.length > 0 && listings[0].lat && listings[0].lng) {
      return [listings[0].lat, listings[0].lng] as [number, number]
    }
    return [37.7749, -122.4194] as [number, number]
  }, [listings])

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-brandOrange">Available Food Near You</h1>
      </header>
      <div className="flex-1">
        <MapContainer center={center} zoom={12} style={{ height: 'calc(100vh - 72px)', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {listings.map(l => (
            <Marker key={l.id} position={[l.lat!, l.lng!]}> 
              <Popup>
                <div className="space-y-1">
                  <div className="font-semibold">{l.name}</div>
                  <div className="text-sm text-gray-700">Qty: {l.quantity}</div>
                  <div className="text-sm text-gray-500">Pickup: {l.pickupTime}</div>
                  <button
                    className="mt-2 w-full bg-brandGreen text-white rounded-lg px-3 py-1"
                    onClick={() => alert('Food Claimed Successfully!')}
                  >
                    Claim this food
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}
