"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Download, Mail, Calendar, MapPin, Plane, Share } from "lucide-react"

interface PaymentSuccessProps {
  bookingDetails: any
  paymentDetails: any
  onTrackRide: () => void
  onNewBooking: () => void
}

export function PaymentSuccess({ bookingDetails, paymentDetails, onTrackRide, onNewBooking }: PaymentSuccessProps) {
  const bookingId = `SKY${Math.random().toString(36).substr(2, 6).toUpperCase()}`

  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Payment Successful!</h2>
        <p className="text-muted-foreground">Your helicopter ride has been booked and confirmed.</p>
      </div>

      {/* Booking Confirmation */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-card-foreground">Booking Confirmation</h3>
          <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Booking ID</span>
            <span className="text-sm font-medium text-card-foreground">{bookingId}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Helicopter</span>
            <span className="text-sm font-medium text-card-foreground">{bookingDetails.helicopter.name}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Passengers</span>
            <span className="text-sm font-medium text-card-foreground">{bookingDetails.passengerCount}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Departure</span>
            <span className="text-sm font-medium text-card-foreground">
              {bookingDetails.scheduledTime === "now" ? "ASAP" : bookingDetails.scheduledTime}
            </span>
          </div>
        </div>
      </Card>

      {/* Trip Details */}
      <Card className="p-4">
        <h3 className="font-semibold text-card-foreground mb-4">Trip Details</h3>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">Pickup</p>
              <p className="text-sm text-muted-foreground">{bookingDetails.pickup}</p>
            </div>
          </div>

          <div className="ml-4 w-px h-4 bg-border"></div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-secondary" />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">Destination</p>
              <p className="text-sm text-muted-foreground">{bookingDetails.destination}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Payment Receipt */}
      <Card className="p-4">
        <h3 className="font-semibold text-card-foreground mb-4">Payment Receipt</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Transaction ID</span>
            <span className="text-card-foreground font-mono">{paymentDetails.transactionId}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Payment Method</span>
            <span className="text-card-foreground">Visa ending in 4242</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Amount Charged</span>
            <span className="text-card-foreground font-semibold">
              R{paymentDetails.amount + Math.round(paymentDetails.amount * 0.15)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Date & Time</span>
            <span className="text-card-foreground">{new Date(paymentDetails.timestamp).toLocaleString()}</span>
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-4">
        <h3 className="font-semibold text-card-foreground mb-4">Contact Information</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Name</span>
            <span className="text-card-foreground">{bookingDetails.contact.name}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Phone</span>
            <span className="text-card-foreground">{bookingDetails.contact.phone}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Email</span>
            <span className="text-card-foreground">{bookingDetails.contact.email}</span>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={onTrackRide}
        >
          <Plane className="w-4 h-4 mr-2" />
          Track Your Ride
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
          <Button variant="outline" className="bg-transparent">
            <Mail className="w-4 h-4 mr-2" />
            Email Receipt
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="bg-transparent">
            <Calendar className="w-4 h-4 mr-2" />
            Add to Calendar
          </Button>
          <Button variant="outline" className="bg-transparent">
            <Share className="w-4 h-4 mr-2" />
            Share Trip
          </Button>
        </div>
      </div>

      {/* Support */}
      <Card className="p-4 bg-muted/50">
        <div className="text-center space-y-2">
          <p className="text-sm font-medium text-card-foreground">Need help?</p>
          <p className="text-xs text-muted-foreground">
            Contact Copter support at +27 11 123 4567 or support@copter.com
          </p>
        </div>
      </Card>

      <Button variant="outline" className="w-full bg-transparent" onClick={onNewBooking}>
        Book Another Ride
      </Button>
    </div>
  )
}
