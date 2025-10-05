"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingCart,
  Clock,
  CreditCard,
  Truck,
  Store,
  Globe,
  User,
  Edit3,
  ChevronDown,
} from "lucide-react"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  category: string
}

export default function OrderPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState("printing-supplies")
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery")
  const [language, setLanguage] = useState("english")

  const categories = [
    { id: "printing-supplies", name: "Printing Supplies", count: 4 },
    { id: "manager-cards", name: "Manager Cards", count: 8 },
    { id: "kitchen-supplies", name: "Kitchen Supplies", count: 12 },
    { id: "pos-hardware", name: "POS Hardware", count: 6 },
  ]

  const products = {
    "printing-supplies": [
      {
        id: "1001",
        name: "Thermal Receipt Paper",
        description: "Thermal Receipt paper for Epson Printers",
        price: 87.0,
        image: "/thermal-receipt-paper-roll.jpg",
      },
      {
        id: "1002",
        name: "Kitchen Receipt Paper",
        description: "Kitchen Receipt Paper",
        price: 68.0,
        image: "/kitchen-receipt-paper.jpg",
      },
      {
        id: "1003",
        name: "Kitchen Printer Ribbons",
        description: "Kitchen Printer Ribbons",
        price: 25.0,
        image: "/printer-ribbon-cartridge.jpg",
      },
      {
        id: "1004",
        name: "Thermal Paper for Portable Terminals 50 Rolls",
        description: "Thermal Paper for Portable Terminals 50 Rolls",
        price: 50.0,
        image: "/portable-terminal-paper-rolls.jpg",
      },
    ],
    "manager-cards": [
      {
        id: "2001",
        name: "Manager Access Card",
        description: "Secure manager access card with RFID",
        price: 15.0,
        image: "/rfid-access-card.jpg",
      },
      {
        id: "2002",
        name: "Staff ID Cards",
        description: "Employee identification cards",
        price: 8.0,
        image: "/employee-id-card.jpg",
      },
    ],
  }

  const addToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([
        ...cart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          category: selectedCategory,
        },
      ])
    }
  }

  const updateQuantity = (id: string, change: number) => {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5" />
                <span className="hidden sm:inline">Back to Home</span>
              </Link>
              <div className="text-2xl font-bold text-gray-900">VITABYTE</div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Globe className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-orange-500">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Order Options */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Section */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <User className="h-5 w-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">CONTACT</h3>
              </div>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <Edit3 className="h-4 w-4" />
                Add Details
              </Button>
            </Card>

            {/* Order Options */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <ShoppingCart className="h-5 w-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">ORDER OPTIONS</h3>
              </div>
              <div className="space-y-3">
                <Button
                  variant={orderType === "delivery" ? "default" : "outline"}
                  className="w-full justify-start gap-2"
                  onClick={() => setOrderType("delivery")}
                >
                  <Truck className="h-4 w-4" />
                  Delivery
                </Button>
                <Button
                  variant={orderType === "pickup" ? "default" : "outline"}
                  className="w-full justify-start gap-2"
                  onClick={() => setOrderType("pickup")}
                >
                  <Store className="h-4 w-4" />
                  Pickup
                </Button>
              </div>
            </Card>

            {/* Time Selection */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-5 w-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">SELECT TIME</h3>
              </div>
              <Button variant="outline" className="w-full justify-between bg-transparent">
                <span>Choose delivery time</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </Card>

            {/* Payment Method */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="h-5 w-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">PAYMENT METHOD</h3>
              </div>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <CreditCard className="h-4 w-4" />
                Choose payment method
              </Button>
            </Card>

            {/* Store Info */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Delivery Info</h4>
                  <div className="text-sm text-gray-600">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Free delivery - $0.00
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Opening Hours</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Monday - Sunday: 12:00 AM - 11:59 PM</div>
                    <div>Monday - Friday: 10:00 AM - 08:00 PM</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Languages</h4>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="english">English</option>
                    <option value="french">Français</option>
                    <option value="spanish">Español</option>
                  </select>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Address</h4>
                  <div className="text-sm text-gray-600">3525 30th Ave Suite# 306, Astoria, NY 11103</div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Phone</h4>
                  <div className="text-sm text-gray-600">+1 718 576 1224</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content - Products */}
          <div className="lg:col-span-2">
            {/* Category Navigation */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category.id)}
                    className="flex items-center gap-2"
                  >
                    {category.name}
                    <Badge variant="secondary" className="text-xs">
                      {category.count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {selectedCategory === "printing-supplies" && "1000 - PRINTING SUPPLIES"}
                  {selectedCategory === "manager-cards" && "2000 - MANAGER CARDS"}
                  {selectedCategory === "kitchen-supplies" && "3000 - KITCHEN SUPPLIES"}
                  {selectedCategory === "pos-hardware" && "4000 - POS HARDWARE"}
                </h2>

                <div className="grid gap-4">
                  {(products[selectedCategory as keyof typeof products] || []).map((product) => (
                    <Card key={product.id} className="p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-6">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {product.id} - {product.name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900 mb-3">${product.price.toFixed(2)}</div>
                          <Button onClick={() => addToCart(product)} className="bg-orange-500 hover:bg-orange-600">
                            <Plus className="h-4 w-4 mr-2" />
                            Add to Cart
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cart Summary - Fixed Bottom */}
        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-1">
                    {getTotalItems()} item{getTotalItems() !== 1 ? "s" : ""} in cart
                  </div>
                  <div className="text-2xl font-bold text-gray-900">Total: ${getTotalPrice().toFixed(2)}</div>
                </div>
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8">
                  Order - {orderType === "delivery" ? "Delivery" : "Pickup"}
                  <ArrowLeft className="h-5 w-5 ml-2 rotate-180" />
                </Button>
              </div>

              {/* Cart Items Preview */}
              <div className="mt-4 space-y-2 max-h-32 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {item.quantity}x {item.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="h-6 w-6 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-xs">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="h-6 w-6 p-0"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty Cart State */}
        {cart.length === 0 && (
          <div className="text-center py-12">
            <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
            <p className="text-gray-600">Add some products to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}
