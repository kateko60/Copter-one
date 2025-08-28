"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Clock, Star, Shield, Wifi, Coffee } from "lucide-react"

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

interface RideSelectionProps {
  pickup: string
  destination: string
  onSelect: (helicopter: HelicopterOption) => void
  onBack: () => void
}

export function RideSelection({ pickup, destination, onSelect, onBack }: RideSelectionProps) {
  const [selectedHelicopter, setSelectedHelicopter] = useState<string | null>(null)

  const helicopters: HelicopterOption[] = [
    {
      id: "skylux",
      name: "SkyLux",
      type: "economy",
      passengers: "2-4",
      eta: 5,
      price: 7200,
      features: ["Standard seating", "Basic safety equipment"],
      rating: 4.2,
      image: "/helicopter.png",
    },
    {
      id: "skypremium",
      name: "SkyPremium",
      type: "premium",
      passengers: "4-6",
      eta: 8,
      price: 10900,
      features: ["Leather seats", "Noise cancellation", "Refreshments"],
      rating: 4.7,
      image: "/luxury-helicopter.png",
    },
    {
      id: "skyexecutive",
      name: "SkyExecutive",
      type: "luxury",
      passengers: "6-8",
      eta: 12,
      price: 15200,
      features: ["Executive lounge", "Wi-Fi", "Champagne service", "Priority boarding"],
      rating: 4.9,
      image: "/executive-helicopter.png",
    },
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "economy":
        return "bg-primary/10 text-primary"
      case "premium":
        return "bg-secondary/10 text-secondary"
      case "luxury":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getFeatureIcon = (feature: string) => {
    if (feature.includes("Wi-Fi")) return <Wifi className="w-3 h-3" />
    if (feature.includes("Champagne") || feature.includes("Refreshments")) return <Coffee className="w-3 h-3" />
    if (feature.includes("safety") || feature.includes("Priority")) return <Shield className="w-3 h-3" />
    return <Star className="w-3 h-3" />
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
        <h2 className="text-xl font-semibold text-foreground">Choose your helicopter</h2>
        <div className="text-sm text-muted-foreground">
          <p>
            {pickup} → {destination}
          </p>
        </div>
      </div>

      {/* Helicopter Options */}
      <div className="space-y-4">
        {helicopters.map((helicopter) => (
          <Card
            key={helicopter.id}
            className={`p-4 cursor-pointer transition-all duration-200 ${
              selectedHelicopter === helicopter.id ? "ring-2 ring-primary bg-primary/5" : "hover:bg-accent/5"
            }`}
            onClick={() => setSelectedHelicopter(helicopter.id)}
          >
            <div className="flex gap-4">
              {/* Helicopter Image */}
              <div className="flex-shrink-0">
                <img
                  src={helicopter.image || "/placeholder.svg"}
                  alt={helicopter.name}
                  className="w-20 h-15 object-cover rounded-lg bg-muted"
                />
              </div>

              {/* Details */}
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-card-foreground">{helicopter.name}</h3>
                      <Badge className={getTypeColor(helicopter.type)}>{helicopter.type}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {helicopter.passengers} passengers
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {helicopter.eta} min away
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {helicopter.rating}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-card-foreground">R{helicopter.price}</p>
                    <p className="text-xs text-muted-foreground">Est. total</p>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Features</p>
                  <div className="flex flex-wrap gap-2">
                    {helicopter.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-1 px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground"
                      >
                        {getFeatureIcon(feature)}
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Continue Button */}
      <Button
        className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        disabled={!selectedHelicopter}
        onClick={() => {
          const selected = helicopters.find((h) => h.id === selectedHelicopter)
          if (selected) onSelect(selected)
        }}
      >
        Continue with {selectedHelicopter ? helicopters.find((h) => h.id === selectedHelicopter)?.name : "Selection"}
      </Button>

      {/* Price Breakdown */}
      {selectedHelicopter && (
        <Card className="p-4 bg-muted/50">
          <h4 className="font-medium text-card-foreground mb-2">Price breakdown</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Base fare</span>
              <span className="text-card-foreground">
                R{helicopters.find((h) => h.id === selectedHelicopter)?.price}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Service fee</span>
              <span className="text-card-foreground">R0</span>
            </div>
            <div className="border-t border-border pt-1 mt-2">
              <div className="flex justify-between font-semibold">
                <span className="text-card-foreground">Total</span>
                <span className="text-card-foreground">
                  R{helicopters.find((h) => h.id === selectedHelicopter)?.price}
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
