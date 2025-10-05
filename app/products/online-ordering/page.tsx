"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ArrowRight,
  Menu,
  X,
  CheckCircle,
  Smartphone,
  Truck,
  Heart,
  CreditCard,
  Clock,
  Star,
  BarChart3,
  Database,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import Header from "@/components/Header"

export default function OnlineOrderingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-accent/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge
                variant="secondary"
                className="mb-6 px-4 py-2 text-sm font-medium bg-purple-500/10 text-purple-600"
              >
                Complete Online Solution
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">Online Ordering</span>
                <br />
                Platform
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
                Complete online ordering platform with delivery management, customer engagement tools, and seamless
                integration with your existing POS system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button
                  size="lg"
                  className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold hover-lift"
                >
                  Launch Your Store
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg font-semibold hover-lift border-2 border-border hover:border-accent bg-transparent"
                >
                  See Demo
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-purple-600" />
                  <span>Mobile Optimized</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-green-600" />
                  <span>Delivery Tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-red-600" />
                  <span>Customer Loyalty</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl p-8 border border-purple-200/20">
                <img
                  src="/modern-online-ordering-app-interface-with-food-del.jpg"
                  alt="Online Ordering Platform"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-purple-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">30%</div>
                <div className="text-sm">Revenue Boost</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Everything You Need to <span className="text-gradient">Sell Online</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              From custom branding to delivery management, our platform provides all the tools you need to succeed
              online.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Smartphone,
                title: "Custom Branding",
                description: "Fully customizable storefront that matches your restaurant's brand and style",
                color: "text-purple-600",
              },
              {
                icon: Truck,
                title: "Delivery Tracking",
                description: "Real-time order tracking and delivery management for better customer experience",
                color: "text-green-600",
              },
              {
                icon: Heart,
                title: "Customer Loyalty",
                description: "Built-in loyalty programs and rewards to keep customers coming back",
                color: "text-red-600",
              },
              {
                icon: CreditCard,
                title: "Payment Integration",
                description: "Secure payment processing with support for all major payment methods",
                color: "text-blue-600",
              },
              {
                icon: BarChart3,
                title: "Order Analytics",
                description: "Detailed insights into order patterns, customer behavior, and sales performance",
                color: "text-orange-600",
              },
              {
                icon: Database,
                title: "Menu Management",
                description: "Easy-to-use menu editor with photos, descriptions, and pricing controls",
                color: "text-teal-600",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-6 glass-effect animate-scale-in hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-accent/10 rounded-full blur-lg group-hover:blur-xl transition-all duration-300" />
                  <feature.icon
                    className={`relative h-10 w-10 ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
                Grow Your <span className="text-gradient">Revenue</span> Online
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Increase Order Value",
                    description: "Smart upselling and cross-selling features to boost average order size",
                  },
                  {
                    title: "Reduce Commission Fees",
                    description: "Direct ordering means no third-party commissions eating into your profits",
                  },
                  {
                    title: "Build Customer Database",
                    description: "Collect valuable customer data for targeted marketing and retention",
                  },
                  {
                    title: "24/7 Availability",
                    description: "Accept orders around the clock, even when your restaurant is closed",
                  },
                ].map((benefit, index) => (
                  <div
                    key={index}
                    className="flex gap-4 animate-slide-in-left"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-accent mt-1" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "30%", label: "Revenue Increase", icon: BarChart3 },
                  { number: "0%", label: "Commission Fees", icon: CreditCard },
                  { number: "24/7", label: "Order Availability", icon: Clock },
                  { number: "95%", label: "Customer Satisfaction", icon: Star },
                ].map((stat, index) => (
                  <Card
                    key={index}
                    className="p-6 text-center glass-effect animate-scale-in hover-lift group"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="relative inline-block mb-4">
                      <div className="absolute inset-0 bg-accent/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300" />
                      <stat.icon className="relative h-8 w-8 mx-auto text-accent group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-3xl font-bold text-gradient mb-2">{stat.number}</div>
                    <div className="text-muted-foreground text-sm font-medium">{stat.label}</div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
            Launch Your <span className="text-accent">Online Store</span> Today
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Start accepting online orders and grow your revenue with our comprehensive online ordering platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-10 py-4 text-lg font-semibold"
            >
              Get Started Free
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-10 py-4 text-lg font-semibold bg-transparent"
              >
                Request Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
        </div>

        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex justify-center mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <img
                  src="/oracle-partner-badge.png"
                  alt="Oracle Partner"
                  className="h-16 w-auto opacity-90 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-12 mb-12">
              <div className="lg:col-span-2">
                <div className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Vitabyte
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-md">
                  Transforming the future of food & beverage technology with innovative solutions for modern
                  restaurants.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="bg-blue-500/20 p-2 rounded-lg">
                      <Mail className="h-4 w-4 text-blue-400" />
                    </div>
                    <span>contact@vitabyte.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="bg-green-500/20 p-2 rounded-lg">
                      <Phone className="h-4 w-4 text-green-400" />
                    </div>
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="bg-purple-500/20 p-2 rounded-lg">
                      <MapPin className="h-4 w-4 text-purple-400" />
                    </div>
                    <span>San Francisco, CA</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-6 text-white">Products</h3>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/products/simphony-pos"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      Simphony POS
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products/rpower-pos"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      RPower POS
                    </Link>
                  </li>
                  <li>
                    <Link href="/products/online-ordering" className="text-white flex items-center gap-2 group">
                      <ArrowRight className="h-3 w-3 opacity-100" />
                      Online Ordering
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-6 text-white">Company</h3>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/about"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      About us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      Our Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/careers"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/success-stories"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      Success stories
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-6 text-white">Support</h3>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/contact"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      Help Center
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/documentation"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/api"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      API Reference
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/status"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      System Status
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-400 text-sm">© 2024 Vitabyte. All rights reserved.</p>
                <div className="flex gap-6 text-sm">
                  <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                  <Link href="/cookies" className="text-slate-400 hover:text-white transition-colors">
                    Cookie Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
