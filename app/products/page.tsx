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
  Zap,
  Shield,
  Globe,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  Monitor,
  Tablet,
  Users,
} from "lucide-react"

export default function ProductsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">


      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-accent/10 text-accent">
              Complete Product Suite
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
              Powerful <span className="text-gradient">Restaurant Technology</span>
              <br />
              Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-3xl mx-auto">
              From point-of-sale systems to online ordering platforms, discover our comprehensive suite of products
              designed to streamline your restaurant operations and boost profitability.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Simphony Oracle POS",
                description: "Enterprise-grade point-of-sale system with advanced reporting and seamless integrations.",
                icon: Monitor,
                color: "bg-blue-500/10 text-blue-600 border-blue-200",
                features: ["Real-time Analytics", "Cloud-based", "Multi-location Support", "Advanced Reporting"],
                href: "/products/simphony-pos",
              },
              {
                title: "RPower POS",
                description: "Flexible and intuitive POS solution perfect for restaurants of all sizes.",
                icon: Tablet,
                color: "bg-green-500/10 text-green-600 border-green-200",
                features: ["Easy Setup", "Mobile Ready", "Inventory Management", "Staff Management"],
                href: "/products/rpower-pos",
              },
              {
                title: "Online Ordering",
                description:
                  "Complete online ordering platform with delivery management and customer engagement tools.",
                icon: Smartphone,
                color: "bg-purple-500/10 text-purple-600 border-purple-200",
                features: ["Custom Branding", "Delivery Tracking", "Customer Loyalty", "Payment Integration"],
                href: "/products/online-ordering",
              },
            ].map((product, index) => (
              <Card
                key={index}
                className="p-8 glass-effect-enhanced hover-lift group cursor-pointer border-border/50 animate-scale-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div
                  className={`inline-flex p-4 rounded-xl mb-6 ${product.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <product.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>
                <ul className="space-y-2 mb-8">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={product.href}>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group-hover:scale-105 transition-transform duration-300">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Why Choose <span className="text-gradient">Vitabyte Products</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Our products are built with the latest technology and designed specifically for the restaurant industry's
              unique challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Optimized performance for peak restaurant hours",
                color: "text-yellow-600",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Bank-level encryption and data protection",
                color: "text-green-600",
              },
              {
                icon: Globe,
                title: "Cloud-Based",
                description: "Access your data anywhere, anytime",
                color: "text-blue-600",
              },
              {
                icon: Users,
                title: "24/7 Support",
                description: "Expert assistance whenever you need it",
                color: "text-purple-600",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-6 text-center glass-effect animate-scale-in hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-accent/10 rounded-full blur-lg" />
                  <feature.icon className={`relative h-12 w-12 mx-auto ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
            Ready to <span className="text-gradient-animated">Upgrade</span> Your Restaurant?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Join thousands of restaurants already using Vitabyte products to streamline operations and increase
            profitability.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 text-lg font-semibold hover-lift"
            >
              Start Free Trial
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="px-10 py-4 text-lg font-semibold hover-lift border-2 border-border hover:border-accent bg-transparent"
              >
                Contact Sales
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
