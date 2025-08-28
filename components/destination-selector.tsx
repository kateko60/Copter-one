"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MapPin, Plane, Building, Mountain, Waves, Star } from "lucide-react"

interface Destination {
  id: string
  name: string
  description: string
  category: "airport" | "city" | "attraction" | "business"
  icon: React.ReactNode
  popular?: boolean
}

interface DestinationSelectorProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  type: "pickup" | "destination"
}

export function DestinationSelector({ value, onChange, placeholder, type }: DestinationSelectorProps) {
  const [showDestinations, setShowDestinations] = useState(false)

  const popularDestinations: Destination[] = [
    {
      id: "or-tambo",
      name: "OR Tambo International Airport",
      description: "Johannesburg's main airport",
      category: "airport",
      icon: <Plane className="w-4 h-4" />,
      popular: true,
    },
    {
      id: "lanseria",
      name: "Lanseria International Airport",
      description: "Alternative Johannesburg airport",
      category: "airport",
      icon: <Plane className="w-4 h-4" />,
      popular: true,
    },
    {
      id: "cape-town-airport",
      name: "Cape Town International Airport",
      description: "Cape Town's main airport",
      category: "airport",
      icon: <Plane className="w-4 h-4" />,
    },
    {
      id: "sandton",
      name: "Sandton City",
      description: "Financial district",
      category: "business",
      icon: <Building className="w-4 h-4" />,
      popular: true,
    },
    {
      id: "v-and-a-waterfront",
      name: "V&A Waterfront",
      description: "Cape Town shopping & dining",
      category: "attraction",
      icon: <Waves className="w-4 h-4" />,
      popular: true,
    },
    {
      id: "table-mountain",
      name: "Table Mountain",
      description: "Iconic Cape Town landmark",
      category: "attraction",
      icon: <Mountain className="w-4 h-4" />,
      popular: true,
    },
    {
      id: "pretoria-cbd",
      name: "Pretoria CBD",
      description: "Capital city center",
      category: "city",
      icon: <Building className="w-4 h-4" />,
    },
    {
      id: "sun-city",
      name: "Sun City Resort",
      description: "Entertainment complex",
      category: "attraction",
      icon: <Star className="w-4 h-4" />,
    },
    {
      id: "kruger-park",
      name: "Kruger National Park",
      description: "Safari destination",
      category: "attraction",
      icon: <Mountain className="w-4 h-4" />,
    },
    {
      id: "durban-beachfront",
      name: "Durban Beachfront",
      description: "Golden Mile beaches",
      category: "attraction",
      icon: <Waves className="w-4 h-4" />,
    },
  ]

  const handleDestinationSelect = (destination: Destination) => {
    onChange(destination.name)
    setShowDestinations(false)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "airport":
        return "bg-blue-100 text-blue-800"
      case "business":
        return "bg-green-100 text-green-800"
      case "attraction":
        return "bg-purple-100 text-purple-800"
      case "city":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        <MapPin
          className={`absolute left-3 top-3 w-5 h-5 ${type === "destination" ? "text-primary" : "text-muted-foreground"}`}
        />
        <Input
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setShowDestinations(true)}
          className="pl-10 bg-input border-border"
        />
        {showDestinations && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1 text-xs"
            onClick={() => setShowDestinations(false)}
          >
            ✕
          </Button>
        )}
      </div>

      {showDestinations && (
        <Card className="p-4 space-y-4 max-h-80 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-card-foreground">Popular Destinations</h3>
            <span className="text-xs text-muted-foreground">Optional shortcuts</span>
          </div>

          {/* Popular destinations first */}
          <div className="space-y-2">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Most Popular</h4>
            {popularDestinations
              .filter((dest) => dest.popular)
              .map((destination) => (
                <div
                  key={destination.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/5 cursor-pointer transition-colors"
                  onClick={() => handleDestinationSelect(destination)}
                >
                  <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-lg">{destination.icon}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-card-foreground">{destination.name}</p>
                    <p className="text-xs text-muted-foreground">{destination.description}</p>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(destination.category)}`}>
                    {destination.category}
                  </div>
                </div>
              ))}
          </div>

          {/* All other destinations */}
          <div className="space-y-2">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">All Destinations</h4>
            {popularDestinations
              .filter((dest) => !dest.popular)
              .map((destination) => (
                <div
                  key={destination.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/5 cursor-pointer transition-colors"
                  onClick={() => handleDestinationSelect(destination)}
                >
                  <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-lg">{destination.icon}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-card-foreground">{destination.name}</p>
                    <p className="text-xs text-muted-foreground">{destination.description}</p>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(destination.category)}`}>
                    {destination.category}
                  </div>
                </div>
              ))}
          </div>

          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              Can't find your destination? Just type it in the search box above.
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
