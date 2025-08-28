"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Plane,
  Clock,
  Banknote,
  Users,
  Star,
  Navigation,
  Phone,
  MessageCircle,
  CheckCircle,
  XCircle,
  Settings,
} from "lucide-react"

interface RideRequest {
  id: string
  passengerName: string
  passengerPhone: string
  pickup: string
  destination: string
  passengers: number
  requestedTime: string
  fare: number
  distance: string
  estimatedDuration: string
  status: "pending" | "accepted" | "declined" | "completed"
}

interface PilotStats {
  todayEarnings: number
  totalRides: number
  rating: number
  hoursFlown: number
}

export function PilotDashboard() {
  const [isOnline, setIsOnline] = useState(true)
  const [currentStatus, setCurrentStatus] = useState<"available" | "busy" | "offline">("available")

  const [rideRequests, setRideRequests] = useState<RideRequest[]>([
    {
      id: "1",
      passengerName: "Sarah Johnson",
      passengerPhone: "+27 82 123 4567",
      pickup: "Downtown Helipad",
      destination: "OR Tambo Airport Terminal A",
      passengers: 2,
      requestedTime: "Now",
      fare: 7200,
      distance: "20.1 km",
      estimatedDuration: "18 min",
      status: "pending",
    },
    {
      id: "2",
      passengerName: "Michael Chen",
      passengerPhone: "+27 83 987 6543",
      pickup: "Sandton Financial District",
      destination: "Lanseria Airport",
      passengers: 1,
      requestedTime: "In 30 minutes",
      fare: 6100,
      distance: "13.2 km",
      estimatedDuration: "15 min",
      status: "pending",
    },
  ])

  const pilotStats: PilotStats = {
    todayEarnings: 19800,
    totalRides: 8,
    rating: 4.9,
    hoursFlown: 6.5,
  }

  const handleAcceptRide = (rideId: string) => {
    setRideRequests((prev) => prev.map((ride) => (ride.id === rideId ? { ...ride, status: "accepted" } : ride)))
    setCurrentStatus("busy")
  }

  const handleDeclineRide = (rideId: string) => {
    setRideRequests((prev) => prev.map((ride) => (ride.id === rideId ? { ...ride, status: "declined" } : ride)))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800"
      case "busy":
        return "bg-amber-100 text-amber-800"
      case "offline":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-3 sm:px-4 py-3 sm:py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded-lg flex items-center justify-center">
              <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
            </div>
            <h1 className="text-lg sm:text-xl font-semibold text-foreground">Copter Pilot</h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-muted-foreground hidden xs:inline">Online</span>
              <Switch checked={isOnline} onCheckedChange={setIsOnline} />
            </div>
            <Button variant="ghost" size="sm" className="h-9 w-9 sm:h-10 sm:w-10">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Pilot Info & Stats */}
          <div className="space-y-4 sm:space-y-6">
            {/* Pilot Profile */}
            <Card className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-card-foreground text-sm sm:text-base">Captain John Davis</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">License: CPL-H-12345</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-muted-foreground">Status</span>
                  <Badge className={getStatusColor(currentStatus)}>{currentStatus}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-muted-foreground">Aircraft</span>
                  <span className="text-xs sm:text-sm font-medium text-card-foreground">Bell 407 - N407SX</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-muted-foreground">Location</span>
                  <span className="text-xs sm:text-sm font-medium text-card-foreground">Downtown Helipad</span>
                </div>
              </div>
            </Card>

            {/* Today's Stats */}
            <Card className="p-4">
              <h3 className="font-semibold text-card-foreground mb-4 text-sm sm:text-base">Today's Performance</h3>
              <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-full mx-auto mb-2">
                    <Banknote className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                  </div>
                  <p className="text-base sm:text-lg font-bold text-card-foreground">R{pilotStats.todayEarnings}</p>
                  <p className="text-xs text-muted-foreground">Earnings</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full mx-auto mb-2">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  </div>
                  <p className="text-base sm:text-lg font-bold text-card-foreground">{pilotStats.totalRides}</p>
                  <p className="text-xs text-muted-foreground">Rides</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-yellow-100 rounded-full mx-auto mb-2">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
                  </div>
                  <p className="text-base sm:text-lg font-bold text-card-foreground">{pilotStats.rating}</p>
                  <p className="text-xs text-muted-foreground">Rating</p>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-full mx-auto mb-2">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                  </div>
                  <p className="text-base sm:text-lg font-bold text-card-foreground">{pilotStats.hoursFlown}h</p>
                  <p className="text-xs text-muted-foreground">Flight Time</p>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-4">
              <h3 className="font-semibold text-card-foreground mb-4 text-sm sm:text-base">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent h-11 sm:h-10" size="sm">
                  <Navigation className="w-4 h-4 mr-2" />
                  Navigate to Pickup
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent h-11 sm:h-10" size="sm">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent h-11 sm:h-10" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Aircraft Status
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column - Ride Requests */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-semibold text-foreground">Ride Requests</h2>
              <Badge variant="secondary">{rideRequests.filter((r) => r.status === "pending").length} pending</Badge>
            </div>

            {/* Pending Requests */}
            <div className="space-y-3 sm:space-y-4">
              {rideRequests
                .filter((ride) => ride.status === "pending")
                .map((ride) => (
                  <Card key={ride.id} className="p-4">
                    <div className="space-y-3 sm:space-y-4">
                      {/* Request Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
                            <AvatarFallback className="text-xs sm:text-sm">
                              {ride.passengerName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-card-foreground text-sm sm:text-base">
                              {ride.passengerName}
                            </p>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                              {ride.passengers} passenger{ride.passengers > 1 ? "s" : ""}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-base sm:text-lg font-bold text-card-foreground">R{ride.fare}</p>
                          <p className="text-xs text-muted-foreground">{ride.distance}</p>
                        </div>
                      </div>

                      {/* Route Information */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full"></div>
                          <span className="text-xs sm:text-sm text-card-foreground">{ride.pickup}</span>
                        </div>
                        <div className="ml-1 sm:ml-1.5 w-px h-3 sm:h-4 bg-border"></div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-secondary rounded-full"></div>
                          <span className="text-xs sm:text-sm text-card-foreground">{ride.destination}</span>
                        </div>
                      </div>

                      {/* Trip Details */}
                      <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                          {ride.requestedTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Navigation className="w-3 h-3 sm:w-4 sm:h-4" />
                          {ride.estimatedDuration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden xs:inline">{ride.passengerPhone}</span>
                          <span className="xs:hidden">Contact</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2">
                        <Button
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white h-11 sm:h-10 text-sm sm:text-base"
                          onClick={() => handleAcceptRide(ride.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-1 sm:mr-2" />
                          Accept
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 bg-transparent h-11 sm:h-10 text-sm sm:text-base"
                          onClick={() => handleDeclineRide(ride.id)}
                        >
                          <XCircle className="w-4 h-4 mr-1 sm:mr-2" />
                          Decline
                        </Button>
                        <Button variant="outline" size="icon" className="h-11 w-11 sm:h-10 sm:w-10 bg-transparent">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon" className="h-11 w-11 sm:h-10 sm:w-10 bg-transparent">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

              {rideRequests.filter((ride) => ride.status === "pending").length === 0 && (
                <Card className="p-8 text-center">
                  <Plane className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-card-foreground mb-2">No pending requests</h3>
                  <p className="text-muted-foreground">
                    {isOnline
                      ? "You're online and ready for new ride requests."
                      : "Go online to receive ride requests."}
                  </p>
                </Card>
              )}
            </div>

            {/* Recent Activity */}
            {rideRequests.filter((ride) => ride.status !== "pending").length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
                <div className="space-y-2">
                  {rideRequests
                    .filter((ride) => ride.status !== "pending")
                    .map((ride) => (
                      <Card key={ride.id} className="p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Badge
                              className={
                                ride.status === "accepted"
                                  ? "bg-green-100 text-green-800"
                                  : ride.status === "declined"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-blue-100 text-blue-800"
                              }
                            >
                              {ride.status}
                            </Badge>
                            <span className="text-sm font-medium text-card-foreground">{ride.passengerName}</span>
                            <span className="text-sm text-muted-foreground">R{ride.fare}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">2 min ago</span>
                        </div>
                      </Card>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
