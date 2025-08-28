"use client"

import { useState, useCallback, useMemo, memo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Clock, Plane, Map, UserIcon, LogOut, Zap, Star } from "lucide-react"
import { MapView } from "@/components/map-view"
import { RideSelection } from "@/components/ride-selection"
import { BookingConfirmation } from "@/components/booking-confirmation"
import { PaymentSelection } from "@/components/payment-selection"
import { PaymentSuccess } from "@/components/payment-success"
import { DestinationSelector } from "@/components/destination-selector"
import { AuthModal } from "@/components/auth-modal"

type BookingStep = "main" | "selection" | "confirmation" | "payment" | "success"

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

interface AuthenticatedUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
}

const AppHeader = memo(
  ({
    user,
    onLogout,
    onShowAuth,
  }: {
    user: AuthenticatedUser | null
    onLogout: () => void
    onShowAuth: () => void
  }) => (
    <header className="bg-card/80 backdrop-blur-sm border-b border-border/50 px-4 lg:px-8 py-3 sm:py-4 sticky top-0 z-50">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
            <Plane className="w-4 h-4 sm:w-6 sm:h-6 text-primary-foreground rotate-45" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Copter
            </h1>
            <p className="text-xs text-muted-foreground -mt-1 hidden xs:block">Premium Air Travel</p>
          </div>
        </div>
        {user ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">{user.firstName}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="hover:bg-destructive/10 h-9 w-9 sm:h-10 sm:w-auto sm:px-3"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline ml-2">Logout</span>
            </Button>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={onShowAuth}
            className="hover:bg-primary/10 h-9 px-3 sm:h-10 sm:px-4"
          >
            <UserIcon className="w-4 h-4 mr-1 sm:mr-2" />
            <span className="text-sm sm:text-base">Sign In</span>
          </Button>
        )}
      </div>
    </header>
  ),
)

const ImageCards = memo(() => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
    <Card className="relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300">
      <div className="aspect-[4/3] sm:aspect-video relative">
        <img
          src="/helicopter-landing-on-luxury-helipad-with-city-sky.png"
          alt="Helicopter landing"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 text-white">
          <p className="font-semibold text-sm sm:text-base">Premium Landing</p>
          <p className="text-xs opacity-90">Luxury helipads</p>
        </div>
      </div>
    </Card>

    <Card className="relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300">
      <div className="aspect-[4/3] sm:aspect-video relative">
        <img
          src="/people-boarding-luxury-helicopter-with-pilot-assis.png"
          alt="Boarding helicopter"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 text-white">
          <p className="font-semibold text-sm sm:text-base">VIP Service</p>
          <p className="text-xs opacity-90">Professional crew</p>
        </div>
      </div>
    </Card>
  </div>
))

export function BookingInterface() {
  const [pickup, setPickup] = useState("")
  const [destination, setDestination] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [showMap, setShowMap] = useState(false) // Default to false as requested
  const [currentStep, setCurrentStep] = useState<BookingStep>("main")
  const [selectedHelicopter, setSelectedHelicopter] = useState<HelicopterOption | null>(null)
  const [bookingDetails, setBookingDetails] = useState<any>(null)
  const [paymentDetails, setPaymentDetails] = useState<any>(null)

  const [user, setUser] = useState<AuthenticatedUser | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)

  const handleBookingStart = useCallback(() => {
    if (!user) {
      setShowAuthModal(true)
      return
    }

    if (pickup && destination) {
      setCurrentStep("selection")
    }
  }, [user, pickup, destination])

  const handleAuthSuccess = useCallback(
    (authenticatedUser: AuthenticatedUser) => {
      setUser(authenticatedUser)
      setShowAuthModal(false)

      if (pickup && destination) {
        setCurrentStep("selection")
      }
    },
    [pickup, destination],
  )

  const handleLogout = useCallback(() => {
    setUser(null)
    setCurrentStep("main")
    setSelectedHelicopter(null)
    setBookingDetails(null)
    setPaymentDetails(null)
  }, [])

  const setAirportDestination = useCallback(() => {
    setDestination("OR Tambo International Airport")
  }, [])

  const setEventDestination = useCallback(() => {
    setDestination("Sun City Resort")
  }, [])

  const isBookingDisabled = useMemo(() => !pickup || !destination, [pickup, destination])

  const handleHelicopterSelect = (helicopter: HelicopterOption) => {
    setSelectedHelicopter(helicopter)
    setCurrentStep("confirmation")
  }

  const handleBookingConfirm = (details: any) => {
    setBookingDetails(details)
    setCurrentStep("payment")
  }

  const handlePaymentConfirm = (paymentMethod: any, paymentInfo: any) => {
    setPaymentDetails(paymentInfo)
    setCurrentStep("success")
  }

  const handleTrackRide = () => {
    // Navigate to tracking page
    window.location.href = "/tracking/ride123"
  }

  const resetBooking = () => {
    setCurrentStep("main")
    setSelectedHelicopter(null)
    setBookingDetails(null)
    setPaymentDetails(null)
    setPickup("")
    setDestination("")
  }

  if (currentStep === "success" && bookingDetails && paymentDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <AppHeader user={user} onLogout={handleLogout} onShowAuth={() => setShowAuthModal(true)} />
        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <div className="max-w-2xl mx-auto">
            <PaymentSuccess
              bookingDetails={bookingDetails}
              paymentDetails={paymentDetails}
              onTrackRide={handleTrackRide}
              onNewBooking={resetBooking}
            />
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "payment" && selectedHelicopter && bookingDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <AppHeader user={user} onLogout={handleLogout} onShowAuth={() => setShowAuthModal(true)} />
        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <div className="max-w-2xl mx-auto">
            <PaymentSelection
              totalAmount={selectedHelicopter.price}
              onPaymentConfirm={handlePaymentConfirm}
              onBack={() => setCurrentStep("confirmation")}
            />
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "confirmation" && selectedHelicopter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <AppHeader user={user} onLogout={handleLogout} onShowAuth={() => setShowAuthModal(true)} />
        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <div className="max-w-2xl mx-auto">
            <BookingConfirmation
              pickup={pickup}
              destination={destination}
              helicopter={selectedHelicopter}
              onConfirm={handleBookingConfirm}
              onBack={() => setCurrentStep("selection")}
            />
          </div>
        </div>
      </div>
    )
  }

  if (currentStep === "selection") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <AppHeader user={user} onLogout={handleLogout} onShowAuth={() => setShowAuthModal(true)} />
        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <div className="max-w-2xl mx-auto">
            <RideSelection
              pickup={pickup}
              destination={destination}
              onSelect={handleHelicopterSelect}
              onBack={() => setCurrentStep("main")}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <AppHeader user={user} onLogout={handleLogout} onShowAuth={() => setShowAuthModal(true)} />

      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Column - Booking Form */}
          <div className="space-y-4 sm:space-y-6">
            <div className="flex justify-center lg:justify-start">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMap(!showMap)}
                className="bg-card/50 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all duration-200 h-10 px-4 text-sm"
              >
                <Map className="w-4 h-4 mr-2" />
                {showMap ? "Hide Map" : "Show Map"}
              </Button>
            </div>

            <ImageCards />

            <Card className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-card/50 backdrop-blur-sm border-primary/10 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-card-foreground">Where to?</h2>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <DestinationSelector value={pickup} onChange={setPickup} placeholder="Pickup location" type="pickup" />

                <DestinationSelector
                  value={destination}
                  onChange={setDestination}
                  placeholder="Destination"
                  type="destination"
                />
              </div>

              <div className="flex gap-2 sm:gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-card/50 hover:bg-primary/10 border-primary/20 h-11 sm:h-10"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm sm:text-base">Now</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-card/50 hover:bg-primary/10 border-primary/20 h-11 sm:h-10"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm sm:text-base">Schedule</span>
                </Button>
              </div>
            </Card>

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              <Card
                className="p-4 sm:p-6 cursor-pointer hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 bg-card/50 backdrop-blur-sm border-primary/10 group min-h-[120px] sm:min-h-[140px]"
                onClick={setAirportDestination}
              >
                <div className="text-center space-y-2 sm:space-y-3 h-full flex flex-col justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Plane className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground text-sm sm:text-base">Airport</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Quick transfer</p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-4 sm:p-6 cursor-pointer hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 bg-card/50 backdrop-blur-sm border-primary/10 group min-h-[120px] sm:min-h-[140px]"
                onClick={setEventDestination}
              >
                <div className="text-center space-y-2 sm:space-y-3 h-full flex flex-col justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Star className="w-6 h-6 sm:w-8 sm:h-8 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground text-sm sm:text-base">Events</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Special occasions</p>
                  </div>
                </div>
              </Card>
            </div>

            <Button
              className="w-full h-12 sm:h-14 text-base sm:text-lg font-bold bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isBookingDisabled}
              onClick={handleBookingStart}
            >
              {user ? (
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Find Helicopters
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <UserIcon className="w-5 h-5" />
                  Sign In to Book
                </div>
              )}
            </Button>

            {!user && (
              <Card className="p-4 sm:p-6 bg-gradient-to-r from-muted/50 to-primary/5 border-primary/20">
                <div className="text-center space-y-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <UserIcon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground text-sm sm:text-base">Account Required</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Create an account or sign in to book your helicopter ride
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Right Column - Map View */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            {showMap && (
              <Card className="p-4 sm:p-6 h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[600px] bg-card/50 backdrop-blur-sm border-primary/10 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-card-foreground flex items-center gap-2 text-sm sm:text-base">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Live Map
                  </h3>
                  <div className="text-xs text-muted-foreground bg-primary/10 px-2 py-1 rounded-full">Real-time</div>
                </div>
                <div className="h-full">
                  <MapView pickup={pickup} destination={destination} showHelicopters={true} />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-2 sm:gap-4">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-primary to-accent rounded-full shadow-sm"></div>
                      <span className="text-muted-foreground">Premium</span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-secondary to-primary rounded-full shadow-sm"></div>
                      <span className="text-muted-foreground">Luxury</span>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground bg-green-500/10 text-green-600 px-2 py-1 rounded-full">
                    ● Live tracking
                  </span>
                </div>
              </Card>
            )}
            {!showMap && (
              <Card className="p-4 sm:p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                <div className="text-center space-y-4">
                  <img
                    src="/luxury-helicopter-flying-over-beautiful-south-afri.png"
                    alt="Helicopter in flight"
                    className="w-full h-36 sm:h-48 object-cover rounded-lg"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-card-foreground mb-2">
                      Experience Premium Flight
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      Soar above South Africa's stunning landscapes with our luxury helicopter service. Professional
                      pilots, premium aircraft, and unmatched safety standards.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-primary">5★</div>
                      <div className="text-xs text-muted-foreground">Safety Rating</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-primary">24/7</div>
                      <div className="text-xs text-muted-foreground">Available</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-primary">15min</div>
                      <div className="text-xs text-muted-foreground">Avg Pickup</div>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} onAuthSuccess={handleAuthSuccess} />
    </div>
  )
}
