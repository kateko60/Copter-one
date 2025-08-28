"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Smartphone, Wallet, Plus, Check, Lock, Banknote } from "lucide-react"

interface PaymentMethod {
  id: string
  type: "card" | "digital_wallet" | "corporate"
  name: string
  details: string
  icon: React.ReactNode
  isDefault?: boolean
}

interface PaymentSelectionProps {
  totalAmount: number
  onPaymentConfirm: (paymentMethod: PaymentMethod, paymentDetails?: any) => void
  onBack: () => void
}

export function PaymentSelection({ totalAmount, onPaymentConfirm, onBack }: PaymentSelectionProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("")
  const [showAddCard, setShowAddCard] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  // Mock payment methods
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "card-1",
      type: "card",
      name: "Visa ending in 4242",
      details: "Expires 12/26",
      icon: <CreditCard className="w-5 h-5" />,
      isDefault: true,
    },
    {
      id: "apple-pay",
      type: "digital_wallet",
      name: "Apple Pay",
      details: "Touch ID or Face ID",
      icon: <Smartphone className="w-5 h-5" />,
    },
    {
      id: "corporate",
      type: "corporate",
      name: "Corporate Account",
      details: "Acme Corp - ZAR Billing",
      icon: <Wallet className="w-5 h-5" />,
    },
  ])

  const [newCardForm, setNewCardForm] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    billingZip: "",
  })

  const handlePayment = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const selectedMethod = paymentMethods.find((method) => method.id === selectedPaymentMethod)
    if (selectedMethod) {
      onPaymentConfirm(selectedMethod, {
        amount: totalAmount,
        timestamp: new Date().toISOString(),
        transactionId: `txn_${Math.random().toString(36).substr(2, 9)}`,
      })
    }

    setIsProcessing(false)
  }

  const handleAddCard = () => {
    const newCard: PaymentMethod = {
      id: `card-${Date.now()}`,
      type: "card",
      name: `Card ending in ${newCardForm.cardNumber.slice(-4)}`,
      details: `Expires ${newCardForm.expiryDate}`,
      icon: <CreditCard className="w-5 h-5" />,
    }

    setPaymentMethods([...paymentMethods, newCard])
    setSelectedPaymentMethod(newCard.id)
    setShowAddCard(false)
    setNewCardForm({
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardholderName: "",
      billingZip: "",
    })
  }

  if (isProcessing) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
            <CreditCard className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Processing Payment</h2>
          <p className="text-muted-foreground">Please wait while we process your payment...</p>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: "60%" }}></div>
          </div>
        </div>
      </div>
    )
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
        <h2 className="text-xl font-semibold text-foreground">Payment</h2>
      </div>

      {/* Payment Summary */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-card-foreground">Payment Summary</h3>
          <Badge className="bg-green-100 text-green-800">
            <Lock className="w-3 h-3 mr-1" />
            Secure
          </Badge>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Helicopter ride</span>
            <span className="text-card-foreground">R{totalAmount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service fee</span>
            <span className="text-card-foreground">R0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Taxes & fees</span>
            <span className="text-card-foreground">R{Math.round(totalAmount * 0.15)}</span>
          </div>
          <div className="border-t border-border pt-2 mt-2">
            <div className="flex justify-between font-semibold text-base">
              <span className="text-card-foreground">Total</span>
              <span className="text-card-foreground">R{totalAmount + Math.round(totalAmount * 0.15)}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Payment Methods */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-card-foreground">Payment Method</h3>
          <Button variant="outline" size="sm" onClick={() => setShowAddCard(true)} className="bg-transparent">
            <Plus className="w-4 h-4 mr-1" />
            Add Card
          </Button>
        </div>

        <RadioGroup value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <div key={method.id} className="flex items-center space-x-3">
                <RadioGroupItem value={method.id} id={method.id} />
                <Label
                  htmlFor={method.id}
                  className="flex-1 flex items-center gap-3 cursor-pointer p-3 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">{method.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-card-foreground">{method.name}</p>
                      {method.isDefault && (
                        <Badge variant="secondary" className="text-xs">
                          Default
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{method.details}</p>
                  </div>
                  {selectedPaymentMethod === method.id && <Check className="w-5 h-5 text-primary" />}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </Card>

      {/* Add New Card Form */}
      {showAddCard && (
        <Card className="p-4">
          <h3 className="font-semibold text-card-foreground mb-4">Add New Card</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={newCardForm.cardNumber}
                onChange={(e) => setNewCardForm({ ...newCardForm, cardNumber: e.target.value })}
                className="bg-input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input
                  id="expiryDate"
                  placeholder="MM/YY"
                  value={newCardForm.expiryDate}
                  onChange={(e) => setNewCardForm({ ...newCardForm, expiryDate: e.target.value })}
                  className="bg-input"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  value={newCardForm.cvv}
                  onChange={(e) => setNewCardForm({ ...newCardForm, cvv: e.target.value })}
                  className="bg-input"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardholderName">Cardholder Name</Label>
              <Input
                id="cardholderName"
                placeholder="John Doe"
                value={newCardForm.cardholderName}
                onChange={(e) => setNewCardForm({ ...newCardForm, cardholderName: e.target.value })}
                className="bg-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="billingZip">Billing ZIP Code</Label>
              <Input
                id="billingZip"
                placeholder="12345"
                value={newCardForm.billingZip}
                onChange={(e) => setNewCardForm({ ...newCardForm, billingZip: e.target.value })}
                className="bg-input"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleAddCard} className="flex-1">
                Add Card
              </Button>
              <Button variant="outline" onClick={() => setShowAddCard(false)} className="flex-1 bg-transparent">
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Security Notice */}
      <Card className="p-4 bg-muted/50">
        <div className="flex items-center gap-2 mb-2">
          <Lock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-card-foreground">Secure Payment</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Your payment information is encrypted and secure. We never store your full card details.
        </p>
      </Card>

      {/* Confirm Payment Button */}
      <Button
        className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        onClick={handlePayment}
        disabled={!selectedPaymentMethod}
      >
        <Banknote className="w-4 h-4 mr-2" />
        Pay R{totalAmount + Math.round(totalAmount * 0.15)}
      </Button>
    </div>
  )
}
