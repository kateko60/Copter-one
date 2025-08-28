"use client"

import { useState, useEffect, useMemo, memo } from "react"
import { MapPin, Navigation, Plane } from "lucide-react"

interface HelicopterLocation {
  id: string
  lat: number
  lng: number
  type: "skylux" | "skypremium"
  eta: number
}

interface MapViewProps {
  pickup?: string
  destination?: string
  showHelicopters?: boolean
}

const HelicopterMarker = memo(({ heli, index }: { heli: HelicopterLocation; index: number }) => (
  <div
    className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-3000"
    style={{
      left: `${20 + index * 25}%`,
      top: `${30 + index * 15}%`,
    }}
  >
    <div className="relative">
      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-white ${
          heli.type === "skylux" ? "bg-primary" : "bg-secondary"
        }`}
      >
        <Plane className="w-3 h-3 text-white" />
      </div>
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-1 py-0.5 rounded text-xs whitespace-nowrap">
        {heli.eta}min
      </div>
    </div>
  </div>
))

export const MapView = memo(({ pickup, destination, showHelicopters = true }: MapViewProps) => {
  const [helicopters, setHelicopters] = useState<HelicopterLocation[]>([
    { id: "1", lat: 40.7589, lng: -73.9851, type: "skylux", eta: 5 },
    { id: "2", lat: 40.7614, lng: -73.9776, type: "skypremium", eta: 8 },
    { id: "3", lat: 40.7505, lng: -73.9934, type: "skylux", eta: 12 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setHelicopters((prev) =>
        prev.map((heli) => ({
          ...heli,
          lat: heli.lat + (Math.random() - 0.5) * 0.001,
          lng: heli.lng + (Math.random() - 0.5) * 0.001,
        })),
      )
    }, 5000) // Increased from 3000ms to 5000ms to reduce CPU usage

    return () => clearInterval(interval)
  }, [])

  const helicopterMarkers = useMemo(
    () =>
      showHelicopters
        ? helicopters.map((heli, index) => <HelicopterMarker key={heli.id} heli={heli} index={index} />)
        : null,
    [showHelicopters, helicopters],
  )

  return (
    <div className="relative w-full h-64 bg-muted rounded-lg overflow-hidden border border-border">
      {/* Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
        {/* Grid pattern to simulate map */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Streets simulation */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-gray-300"></div>
          <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-gray-300"></div>
          <div className="absolute left-1/4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
          <div className="absolute left-3/4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
        </div>
      </div>

      {/* Pickup Location */}
      {pickup && (
        <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow-md whitespace-nowrap">
              Pickup
            </div>
          </div>
        </div>
      )}

      {/* Destination Location */}
      {destination && (
        <div className="absolute top-3/4 right-1/3 transform translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              <MapPin className="w-4 h-4 text-secondary-foreground" />
            </div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs font-medium shadow-md whitespace-nowrap">
              Destination
            </div>
          </div>
        </div>
      )}

      {/* Route Line */}
      {pickup && destination && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <path
            d="M 33% 25% Q 50% 40% 67% 75%"
            stroke="#6366f1"
            strokeWidth="3"
            strokeDasharray="8,4"
            fill="none"
            className="animate-pulse"
          />
        </svg>
      )}

      {/* Helicopters */}
      {helicopterMarkers}

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
          <Navigation className="w-4 h-4 text-gray-600" />
        </button>
        <div className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden">
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 font-bold">
            +
          </button>
          <div className="w-full h-px bg-gray-200"></div>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600 font-bold">
            −
          </button>
        </div>
      </div>

      {/* Current Location Button */}
      <button className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
      </button>
    </div>
  )
})
