"use client"

import { useState, useEffect, useCallback, useMemo, memo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plane, MapPin, Clock, Phone, MessageCircle, Navigation, Star, Users, AlertCircle } from "lucide-react"

interface RideTrackingProps {
  rideId: string
  pickup: string
  destination: string
  pilotName: string
  pilotPhone: string
  pilotRating: number
  helicopterModel: string
  estimatedArrival: number
  onRideComplete: () => void
  onCancel: () => void
}

type RideStatus =
  | "pilot_en_route"
  | "arrived_pickup"
  | "passenger_picked_up"
  | "en_route_destination"
  | "arrived_destination"

const PilotInfo = memo(
  ({
    pilotName,
    pilotPhone,
    pilotRating,
    helicopterModel,
  }: {
    pilotName: string
    pilotPhone: string
    pilotRating: number
    helicopterModel: string
  }) => (
    <Card className="p-4">
      <h3 className="font-semibold text-card-foreground mb-3">Your Pilot</h3>
      <div className="flex items-center gap-3 mb-4">
        <Avatar className="w-12 h-12">
          <AvatarImage src="/placeholder.svg" />
          <AvatarFallback>
            {pilotName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-medium text-card-foreground">{pilotName}</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-muted-foreground">{pilotRating}</span>
            </div>
            <span className="text-sm text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">{helicopterModel}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1 bg-transparent">
          <Phone className="w-4 h-4 mr-2" />
          Call Pilot
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          <MessageCircle className="w-4 h-4 mr-2" />
          Message
        </Button>
      </div>
    </Card>
  ),
)

export const RideTracking = memo(
  ({
    rideId,
    pickup,
    destination,
    pilotName,
    pilotPhone,
    pilotRating,
    helicopterModel,
    estimatedArrival,
    onRideComplete,
    onCancel,
  }: RideTrackingProps) => {
    const [currentStatus, setCurrentStatus] = useState<RideStatus>("pilot_en_route")
    const [helicopterPosition, setHelicopterPosition] = useState({ lat: 40.7505, lng: -73.9934 })
    const [eta, setEta] = useState(estimatedArrival)
    const [flightPath, setFlightPath] = useState<Array<{ lat: number; lng: number }>>([])

    // Simulate real-time tracking updates
    useEffect(() => {
      const interval = setInterval(() => {
        // Update helicopter position
        setHelicopterPosition((prev) => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.002,
          lng: prev.lng + (Math.random() - 0.5) * 0.002,
        }))

        // Update flight path
        setFlightPath((prev) => [...prev.slice(-10), helicopterPosition])

        // Update ETA
        setEta((prev) => Math.max(0, prev - 0.5))

        // Simulate status changes
        if (eta <= 1 && currentStatus === "pilot_en_route") {
          setCurrentStatus("arrived_pickup")
        } else if (eta <= 0 && currentStatus === "arrived_pickup") {
          setTimeout(() => setCurrentStatus("passenger_picked_up"), 2000)
        } else if (currentStatus === "passenger_picked_up") {
          setTimeout(() => setCurrentStatus("en_route_destination"), 3000)
        } else if (eta <= 0 && currentStatus === "en_route_destination") {
          setCurrentStatus("arrived_destination")
          setTimeout(onRideComplete, 2000)
        }
      }, 3000) // Increased from 2000ms to 3000ms to reduce CPU usage

      return () => clearInterval(interval)
    }, [eta, currentStatus, helicopterPosition, onRideComplete])

    const getStatusInfo = (status: RideStatus) => {
      switch (status) {
        case "pilot_en_route":
          return {
            title: "Pilot en route to pickup",
            description: "Your pilot is flying to your pickup location",
            color: "bg-blue-100 text-blue-800",
            icon: <Navigation className="w-4 h-4" />,
          }
        case "arrived_pickup":
          return {
            title: "Pilot has arrived",
            description: "Your pilot is waiting at the pickup location",
            color: "bg-green-100 text-green-800",
            icon: <MapPin className="w-4 h-4" />,
          }
        case "passenger_picked_up":
          return {
            title: "Passenger picked up",
            description: "You're now aboard and ready for takeoff",
            color: "bg-purple-100 text-purple-800",
            icon: <Users className="w-4 h-4" />,
          }
        case "en_route_destination":
          return {
            title: "En route to destination",
            description: "Flying to your destination",
            color: "bg-amber-100 text-amber-800",
            icon: <Plane className="w-4 h-4" />,
          }
        case "arrived_destination":
          return {
            title: "Arrived at destination",
            description: "You have safely arrived at your destination",
            color: "bg-green-100 text-green-800",
            icon: <MapPin className="w-4 h-4" />,
          }
      }
    }

    const statusInfo = useMemo(() => getStatusInfo(currentStatus), [currentStatus])

    const handleCancel = useCallback(() => {
      onCancel()
    }, [onCancel])

    return (
      <div className="space-y-6">
        {/* Live Map */}
        <Card className="p-4">
          <div className="relative w-full h-80 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg overflow-hidden border border-border">
            {/* Map Background */}
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%">
                <defs>
                  <pattern id="tracking-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#tracking-grid)" />
              </svg>
            </div>

            {/* Streets */}
            <div className="absolute inset-0">
              <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-gray-300"></div>
              <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-gray-300"></div>
              <div className="absolute left-1/4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
              <div className="absolute left-3/4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
            </div>

            {/* Flight Path */}
            {flightPath.length > 1 && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path
                  d={`M ${flightPath.map((point, index) => `${20 + index * 5}% ${30 + index * 2}%`).join(" L ")}`}
                  stroke="#6366f1"
                  strokeWidth="2"
                  strokeDasharray="4,2"
                  fill="none"
                  className="opacity-60"
                />
              </svg>
            )}

            {/* Pickup Location */}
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

            {/* Destination */}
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

            {/* Helicopter Position */}
            <div
              className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-2000"
              style={{
                left: `${40 + (helicopterPosition.lng + 73.9934) * 1000}%`,
                top: `${50 + (helicopterPosition.lat - 40.7505) * 1000}%`,
              }}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg border-2 border-white animate-pulse">
                  <Plane className="w-5 h-5 text-accent-foreground" />
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                  {eta > 0 ? `${Math.ceil(eta)} min` : "Arrived"}
                </div>
                {/* Radar circle */}
                <div className="absolute inset-0 w-10 h-10 border-2 border-accent/30 rounded-full animate-ping"></div>
              </div>
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <button className="w-8 h-8 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
                <Navigation className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </Card>

        {/* Status Card */}
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Badge className={statusInfo.color}>
              {statusInfo.icon}
              <span className="ml-1">{statusInfo.title}</span>
            </Badge>
            {eta > 0 && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                {Math.ceil(eta)} min away
              </div>
            )}
          </div>
          <p className="text-muted-foreground mb-4">{statusInfo.description}</p>

          {/* Route Info */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-card-foreground">{pickup}</span>
            </div>
            <div className="ml-1.5 w-px h-4 bg-border"></div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="text-card-foreground">{destination}</span>
            </div>
          </div>

          {/* Live Updates */}
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-card-foreground">Live Updates</span>
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>• Helicopter position updated 2 seconds ago</p>
              <p>• Weather conditions: Clear skies, 15 mph winds</p>
              <p>• Flight altitude: 1,500 feet</p>
            </div>
          </div>
        </Card>

        {/* Pilot Information */}
        <PilotInfo
          pilotName={pilotName}
          pilotPhone={pilotPhone}
          pilotRating={pilotRating}
          helicopterModel={helicopterModel}
        />

        {/* Emergency & Support */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-card-foreground">Safety & Support</h3>
          </div>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Emergency Contact: 10111
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              Copter Support: +27 11 123 4567
            </Button>
          </div>
        </Card>

        {/* Cancel Ride (only show if not picked up) */}
        {(currentStatus === "pilot_en_route" || currentStatus === "arrived_pickup") && (
          <Button variant="destructive" className="w-full" onClick={handleCancel}>
            Cancel Ride
          </Button>
        )}
      </div>
    )
  },
)
