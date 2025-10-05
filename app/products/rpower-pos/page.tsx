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
  Users,
  Smartphone,
  Shield,
  Zap,
  Clock,
  Star,
  BarChart3,
  CreditCard,
  Database,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import Header from "@/components/Header"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function RPowerPOSPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
    const navigate = useRouter()

  

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-accent/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-green-500/10 text-green-600">
                Flexible & Intuitive
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">RPower</span>
                <br />
                POS System
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Whether you’re a trendy bar proprietor, fine dining restaurateur, or anything in between, RPOWER has one goal: to better your customer experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button
                   onClick={() => navigate.push("/request-for-pos-quote")}

                  size="lg"
                  className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold hover-lift"
                >
Get Free Quote 
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
                
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-green-600" />
                  <span>Quick Setup</span>
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-blue-600" />
                  <span>Mobile Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-purple-600" />
                  <span>500+ Restaurants</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-3xl p-8 border border-green-200/20">
                <img
                  src="/modern-tablet-pos-system-interface-with-order-mana.jpg"
                  alt="RPower POS Interface"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-green-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">5 min</div>
                <div className="text-sm">Setup Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>



           {/* Section 2:  */}
            <section className="py-24 bg-muted/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="order-2 lg:order-1 relative">
                    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-200/20">
                      <Image
                        src="/rpower-1.jpg"
                        alt="Advanced Analytics Dashboard"
                        className="w-full h-auto rounded-2xl shadow-2xl"
                      width={150}
                      height={150}
                      />
                    </div>
                    
                  </div>
                  <div className="order-1 lg:order-2">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                      <span className="text-gradient">Market  </span>Verticles 
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
RPOWER POS is a complete Point of Sale Software and Solution for Restaurants Bars, and Franchises. The Services and Solutions coupled with our flagship POS Software RPOWER POS to provide unmatched flexibility, reliability, and speed for today’s restaurants. From off-site, real-time reporting and extensive customer relationship programs, to our countless integrations and partnerships with online ordering and management services, RPOWER POS puts you in control.                    </p>
      
                  </div>
                </div>
              </div>
            </section>


                       {/* Section 3:  */}
            <section className="py-24 bg-muted/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="order-1 lg:order-2 relative">
                    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-200/20">
                      <Image
                        src="/POS-FingerScreen-compressed-scaled.jpg"
                        alt="Advanced Analytics Dashboard"
                        className="w-full h-auto rounded-2xl shadow-2xl"
                      width={150}
                      height={150}
                      />
                    </div>
                    
                  </div>
                  <div className="order-2 lg:order-1">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                      <span className="text-gradient">Fine Dining &  </span>Table Service
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
RPOWER Point of Sale has developed features catered specifically towards the Table Service environment. Intuitive operations for splitting checks, menu coursing, and hold/fire ordering reduce time at the POS terminal, keeping the attention of the service staff on the customer.
                   </p>
      <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
        RPOWER POS also includes built-in features to increase staff awareness. Simplifies in-house communication with employee messaging, count down/86 notification, and menu item/specials description capabilities.
      </p>
      <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
        Smart ordering software with forced and unforced modifier selections complete the order process while minimizing touches.
      </p>
      <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">   
Integrated high-speed credit card processing with definable capabilities for off-line processing and security overrides for multiple single-card transactions, tip percentages, and validation printing provides flexible controls for payment processing and advanced credit card security.
      </p>
                  </div>
                </div>
              </div>
            </section>

            

                       {/* Section 4:  */}

              <section className="py-24 bg-muted/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="order-2 lg:order-1 relative">
                    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-200/20">
                      <Image
                        src="/KitchenPointOfSaleHeaderImage1920min.jpg"
                        alt="Advanced Analytics Dashboard"
                        className="w-full h-auto rounded-2xl shadow-2xl"
                      width={150}
                      height={150}
                      />
                    </div>
                    
                  </div>
                  <div className="order-1 lg:order-2">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                      <span className="text-gradient">Quick Service &   </span>Counter Operation 
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
Quick Service and Counter Operations functionality, increases operator efficiency and accuracy, cutting customer time at the register. </p>    
                  <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed" >
Several built-in features to improve point-of-sale performance and maximize return on investment.
                  </p>
                  <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
                    RPOWER POS can accommodate a secondary, customer facing LCD display at each register for looping promotional video without the need for costly third-party software.
                  </p>
                  </div>
                </div>
              </div>
            </section>


                       {/* Section 5:  */}
            <section className="py-24 bg-muted/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="order-1 lg:order-2 relative">
                    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-200/20">
                      <Image
                        src="/StockedBarBanner-min.jpg"
                        alt="Advanced Analytics Dashboard"
                        className="w-full h-auto rounded-2xl shadow-2xl"
                      width={150}
                      height={150}
                      />
                    </div>
                    
                  </div>
                  <div className="order-2 lg:order-1">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                      <span className="text-gradient">Bar &   </span>NightClub
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
The speed and simplicity of RPOWER POS Bar & NightClub configuration provide a lightning-fast order to completion time without sacrificing detailed item tracking.                   </p>
      <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
Cash transactions can be completed in two touches taking less than a second to complete an order.      </p>
      <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
A credit card pre-authorization of funds can be started with each new tab securing payment and protecting your liability from customer walk-outs. High-speed credit card processing allows credit card authorizations to be completed in under 3 seconds, keeping your bartender in the flow of business.      </p>

                  </div>
                </div>
              </div>
            </section>

                       {/* Section 6:  */}
              <section className="py-24 bg-muted/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="order-2 lg:order-1 relative">
                    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-200/20">
                      <Image
                        src="/DesktopAnalyticsCompressed.png"
                        alt="Advanced Analytics Dashboard"
                        className="w-full h-auto rounded-2xl shadow-2xl"
                      width={150}
                      height={150}
                      />
                    </div>
                    
                  </div>
                  <div className="order-1 lg:order-2">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                      <span className="text-gradient">Quick Service &   </span>Counter Operation 
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
The RPOWER POS Dashboard brings a higher level of management for ownership. It creates the ability to keep a close eye of site operations while away from the establishment. The RPOWER Dashboard is a real-time secure web-page viewable from any web-enabled device. Data points include real-time site and server sales, discounts, voids, check and guest averages, and much more.</p>    
                  <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed" >
The RPOWER Dashboard is included for all current version RPOWER POS systems. Contact your local RPOWER Dealership to enable your secure Dashboard.                  </p>
                  
                  </div>
                </div>
              </div>
            </section>



      

      

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Built for <span className="text-gradient">Simplicity</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              RPower POS combines powerful functionality with an intuitive interface that your staff will love to use.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Quick Setup",
                description: "Get up and running in minutes with our streamlined onboarding process",
                color: "text-yellow-600",
              },
              {
                icon: Smartphone,
                title: "Mobile Ready",
                description: "Take orders anywhere with our mobile-optimized interface",
                color: "text-blue-600",
              },
              {
                icon: Users,
                title: "Staff Management",
                description: "Easy employee scheduling, time tracking, and performance monitoring",
                color: "text-purple-600",
              },
              {
                icon: BarChart3,
                title: "Smart Reporting",
                description: "Actionable insights with customizable reports and analytics",
                color: "text-green-600",
              },
              {
                icon: Database,
                title: "Inventory Control",
                description: "Real-time inventory tracking with automated reorder alerts",
                color: "text-orange-600",
              },
              {
                icon: CreditCard,
                title: "Payment Flexibility",
                description: "Accept all payment types with integrated processing solutions",
                color: "text-red-600",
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
                Perfect for <span className="text-gradient">Growing</span> Restaurants
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Easy to Learn",
                    description: "Intuitive interface that reduces training time and increases staff productivity",
                  },
                  {
                    title: "Affordable Pricing",
                    description: "Competitive pricing with no hidden fees or long-term contracts required",
                  },
                  {
                    title: "Scalable Solution",
                    description: "Grows with your business from single location to multi-unit operations",
                  },
                  {
                    title: "Reliable Support",
                    description: "Dedicated customer support team available when you need assistance",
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
                  { number: "500+", label: "Happy Customers", icon: Users },
                  { number: "5 min", label: "Setup Time", icon: Clock },
                  { number: "24/7", label: "Support Available", icon: Shield },
                  { number: "99%", label: "Customer Satisfaction", icon: Star },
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
            Start Your <span className="text-accent">Free Trial</span> Today
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Experience the simplicity and power of RPower POS with our 30-day free trial. No setup fees, no commitments.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
             onClick={() => navigate.push("/request-for-pos-quote")} 
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-10 py-4 text-lg font-semibold"
            >
              Start Free Trial
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
            <Link href="/contact">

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
                    <Link href="/products/rpower-pos" className="text-white flex items-center gap-2 group">
                      <ArrowRight className="h-3 w-3 opacity-100" />
                      RPower POS
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products/online-ordering"
                      className="text-slate-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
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
