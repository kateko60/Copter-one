"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Clock, Users, Plane, Phone, Mail, User } from "lucide-react"

interface HelicopterOption {
  id: string
  name: string
  type: "economy" | "premium" | "luxury"
  passengers: string
  eta: number
  price: number
  features: string[]
  rating: number
  image: string
}

interface BookingConfirmationProps {
  pickup: string
  destination: string
  helicopter: HelicopterOption
  onConfirm: (bookingDetails: any) => void
  onBack: () => void
}

export function BookingConfirmation({ pickup, destination, helicopter, onConfirm, onBack }: BookingConfirmationProps) {
  const [passengerCount, setPassengerCount] = useState("1")
  const [scheduledTime, setScheduledTime] = useState("now")
  const [customTime, setCustomTime] = useState("")
  const [contactName, setContactName] = useState("")
  const [contactPhone, setContactPhone] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [specialRequests, setSpecialRequests] = useState("")

  const handleConfirm = () => {
    const bookingDetails = {
      pickup,
      destination,
      helicopter,
      passengerCount: Number.parseInt(passengerCount),
      scheduledTime: scheduledTime === "custom" ? customTime : scheduledTime,
      contact: {
        name: contactName,
        phone: contactPhone,
        email: contactEmail,
      },
      specialRequests,
    }
    onConfirm(bookingDetails)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onBack}>
            ← Back
          </Button>
        </div>
        <h2 className="text-xl font-semibold text-foreground">Confirm your booking</h2>
      </div>

      {/* Trip Summary */}
      <Card className="p-4 space-y-4">
        <h3 className="font-semibold text-card-foreground">Trip summary</h3>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">From</p>
              <p className="text-sm text-muted-foreground">{pickup}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">To</p>
              <p className="text-sm text-muted-foreground">{destination}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
              <Plane className="w-4 h-4 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">{helicopter.name}</p>
              <p className="text-sm text-muted-foreground">
                {helicopter.passengers} passengers • R{helicopter.price}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Booking Details */}
      <Card className="p-4 space-y-4">
        <h3 className="font-semibold text-card-foreground">Booking details</h3>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="passengers" className="text-sm font-medium">
              <Users className="w-4 h-4 inline mr-1" />
              Passengers
            </Label>
            <Select value={passengerCount} onValueChange={setPassengerCount}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: Number.parseInt(helicopter.passengers.split("-")[1]) }, (_, i) => (
                  <SelectItem key={i + 1} value={(i + 1).toString()}>
                    {i + 1} passenger{i > 0 ? "s" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className="text-sm font-medium">
              <Clock className="w-4 h-4 inline mr-1" />
              Departure
            </Label>
            <Select value={scheduledTime} onValueChange={setScheduledTime}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="now">Now</SelectItem>
                <SelectItem value="15min">In 15 minutes</SelectItem>
                <SelectItem value="30min">In 30 minutes</SelectItem>
                <SelectItem value="1hour">In 1 hour</SelectItem>
                <SelectItem value="custom">Custom time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {scheduledTime === "custom" && (
          <div className="space-y-2">
            <Label htmlFor="customTime">Custom departure time</Label>
            <Input
              id="customTime"
              type="datetime-local"
              value={customTime}
              onChange={(e) => setCustomTime(e.target.value)}
              className="bg-input"
            />
          </div>
        )}
      </Card>

      {/* Contact Information */}
      <Card className="p-4 space-y-4">
        <h3 className="font-semibold text-card-foreground">Contact information</h3>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              <User className="w-4 h-4 inline mr-1" />
              Full name
            </Label>
            <Input
              id="name"
              placeholder="Enter your full name"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="bg-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">
              <Phone className="w-4 h-4 inline mr-1" />
              Phone number
            </Label>
            <Input
              id="phone"
              placeholder="+27 82 123 4567"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              className="bg-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              <Mail className="w-4 h-4 inline mr-1" />
              Email address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="bg-input"
            />
          </div>
        </div>
      </Card>

      {/* Special Requests */}
      <Card className="p-4 space-y-4">
        <h3 className="font-semibold text-card-foreground">Special requests</h3>
        <div className="space-y-2">
          <Label htmlFor="requests" className="text-sm font-medium">
            Additional notes (optional)
          </Label>
          <Textarea
            id="requests"
            placeholder="Any special requirements or requests..."
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            className="bg-input min-h-[80px]"
          />
        </div>
      </Card>

      {/* Confirm Button */}
      <Button
        className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        onClick={handleConfirm}
        disabled={!contactName || !contactPhone || !contactEmail}
      >
        Confirm Booking • R{helicopter.price}
      </Button>
    </div>
  )
}
