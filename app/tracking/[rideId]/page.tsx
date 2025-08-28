"use client"

import { useState } from "react"
import { RideTracking } from "@/components/ride-tracking"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star, Plane } from "lucide-react"

export default function TrackingPage({ params }: { params: { rideId: string } }) {
  const [rideCompleted, setRideCompleted] = useState(false)
  const [rideCancelled, setRideCancelled] = useState(false)

  if (rideCancelled) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <Plane className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-card-foreground">Ride Cancelled</h2>
          <p className="text-muted-foreground">
            Your helicopter ride has been cancelled. You will not be charged for this trip.
          </p>
          <Button onClick={() => (window.location.href = "/")} className="w-full">
            Book Another Ride
          </Button>
        </Card>
      </div>
    )
  }

  if (rideCompleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <Plane className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-card-foreground">Trip Completed!</h2>
          <p className="text-muted-foreground">
            Thank you for flying with Copter. We hope you enjoyed your helicopter experience.
          </p>

          {/* Rating */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-card-foreground">Rate your pilot</p>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} className="p-1">
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                </button>
              ))}
            </div>
          </div>

          <Button onClick={() => (window.location.href = "/")} className="w-full">
            Book Another Ride
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Plane className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">Live Tracking</h1>
          </div>
          <div className="text-sm text-muted-foreground">Ride #{params.rideId}</div>
        </div>
      </header>

      {/* Tracking Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <RideTracking
          rideId={params.rideId}
          pickup="Downtown Helipad"
          destination="JFK Airport Terminal 4"
          pilotName="Captain John Davis"
          pilotPhone="+27 82 123 4567"
          pilotRating={4.9}
          helicopterModel="Bell 407"
          estimatedArrival={8}
          onRideComplete={() => setRideCompleted(true)}
          onCancel={() => setRideCancelled(true)}
        />
      </div>
    </div>
  )
}
