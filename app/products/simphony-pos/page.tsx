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
  BarChart3,
  CreditCard,
  Database,
  Shield,
  Zap,
  Globe,
  Users,
  Clock,
  Award,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function SimphonyPOSPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useRouter()

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <nav className="fixed top-0 w-full z-50 glass-effect border-b border-border/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-gradient">
                Vitabyte
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/about"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                About
              </Link>
              <div className="relative group">
                <Link href="/products" className="text-foreground font-medium">
                  Products
                </Link>
                <div className="absolute top-full left-0 mt-2 w-64 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-4 space-y-2">
                    <Link
                      href="/products/simphony-pos"
                      className="block px-3 py-2 text-sm text-foreground bg-muted rounded-md"
                    >
                      Simphony Oracle POS
                    </Link>
                    <Link
                      href="/products/rpower-pos"
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      RPower POS
                    </Link>
                    <Link
                      href="/products/online-ordering"
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      Online Ordering
                    </Link>
                  </div>
                </div>
              </div>
              <Link
                href="/services"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                Services
              </Link>
              <Link
                href="/contact"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                Contact
              </Link>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6">
                Get Started
              </Button>
            </div>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg md:hidden animate-fade-in-up">
          <div className="flex flex-col items-center justify-center h-full space-y-8 text-xl">
            <Link href="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">
              About
            </Link>
            <Link href="/products" onClick={() => setIsMenuOpen(false)} className="text-accent">
              Products
            </Link>
            <Link href="/services" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">
              Services
            </Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">
              Contact
            </Link>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3">
              Get Started
            </Button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-accent/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-blue-500/10 text-blue-600">
                Oracle Partnership
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">Simphony Oracle</span>
                <br />
                POS System
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
               We proudly offer Simphony Oracle POS — An innovative solution crafted to transform your business approach fundamentally.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button
                onClick={() => navigate.push("/request-for-pos-quote")}
                  size="lg"
                  className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold hover-lift"
                >
Get a Free Quote
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>

              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-blue-600" />
                  <span>Oracle Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>Enterprise Grade</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-purple-600" />
                  <span>1000+ Locations</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl p-8 border border-blue-200/20">
                <img
                  src="/modern-restaurant-pos-system-interface-with-analyt.jpg"
                  alt="Simphony POS Interface"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-sm">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Advanced Analytics & Reporting */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-3xl p-8 border border-green-200/20">
                <Image
                  src="/80.jpg"
                  alt="Advanced Analytics Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                width={150}
                height={150}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">Real-Time</div>
                <div className="text-sm">Analytics</div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                Elevate Your Restaurant Business  <span className="text-gradient">with Simphony Oracle POS from Vitabyte</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
               In today’s rapidly evolving dining industry, restaurant proprietors and managers are always on the lookout for methods to improve efficiency, enrich guest experiences, and increase earnings. Recognizing the specific hurdles encountered in the foodservice sector, Vitabyte presents Simphony Oracle POS. This state-of-the-art system is tailored to transform your business operations fundamentally.
              </p>
              <Button
               onClick={() => navigate.push("/request-for-pos-quote")}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold hover-lift"
              >
               Request a Quote 
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">Success </span> Story
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
               In the ever-evolving landscape of the restaurant industry, staying ahead of the curve is essential for success. For the past decade, Pantry Market Eatery, under the visionary leadership of Aristides Dalachanis, has not only weathered the storm but thrived, thanks in large part to their partnership with Vitabyte. With a keen focus on customer satisfaction and innovative technology, this dynamic duo has set a new standard for dining experiences.
              </p>
              
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500/10 to-orange-500/10 rounded-3xl p-8 border border-purple-200/20">
                 <Image
                  src="/Pantry-Market-Eatery-Interior-1.jpg"
                  alt="Advanced Analytics Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                width={150}
                height={150}
                />
              </div>
              <div className="absolute -top-6 -right-6 bg-purple-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">300+</div>
                <div className="text-sm">Integrations</div>
              </div>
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
                  src="/aa.jpg"
                  alt="Advanced Analytics Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                width={150}
                height={150}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-orange-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm">Support</div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">Unparalleled </span>Efficiency 
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
                Efficiency is crucial for any restaurant’s success, and Simphony Oracle POS brings that to the forefront with a smooth, streamlined process. This robust platform makes order handling more straightforward, shortens customer wait times, and enhances table rotation efficiency. It allows your team to concentrate on the core aspect of hospitality—providing outstanding service and making sure every customer departs happily.
              </p>

            </div>
          </div>
        </div>
      </section>

{/* Section 5:  */}
 <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">Enhanced Customer </span> Experience 
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
In the highly competitive restaurant industry, delivering top-notch customer service is essential. Simphony Oracle POS empowers you to offer a tailored experience to every diner. Effortlessly modify orders, fulfill unique demands, and record guest preferences, enhancing their experience and encouraging repeat visits.              </p>
            
            </div>
                        <div className="order-1 lg:order-2 relative">
              <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-200/20">
                <Image
                  src="/o.jpg"
                  alt="Advanced Analytics Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                width={150}
                height={150}
                />
              </div>
              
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
                  src="/symphony6.png"
                  alt="Advanced Analytics Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                width={150}
                height={150}
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">Comprehensive Reporting </span> and Analytics 
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
Data plays a pivotal role in making well-informed business choices. With Simphony Oracle POS, you get access to extensive reporting and analytics capabilities, enabling you to deeply understand your business’s performance. You can examine sales patterns, keep track of inventory levels, and spot potential areas for expansion, all through a user-friendly dashboard.              </p>
              
            </div>
          </div>
        </div>
      </section>

         {/* Section 7: */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-1 lg:order-2 relative">
              <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-200/20">
                <Image
                  src="/m.jpg"
                  alt="Advanced Analytics Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                width={150}
                height={150}
                />
              </div>
             
            </div>
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                <span className="text-gradient">Scalability </span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
Whether you’re operating a single restaurant or overseeing a network of eateries, Simphony Oracle POS is built to scale alongside your enterprise. It allows for effortless integration of extra terminals, broadening your menu options, and coordinating numerous sites through a unified system, facilitating growth and management.              </p>

            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Enterprise <span className="text-gradient">Features</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Comprehensive functionality designed for high-volume restaurants and multi-location operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart3,
                title: "Advanced Analytics",
                description: "Real-time reporting with customizable dashboards and deep business insights",
                color: "text-blue-600",
              },
              {
                icon: Database,
                title: "Cloud Infrastructure",
                description: "Scalable cloud-based architecture with automatic updates and backups",
                color: "text-green-600",
              },
              {
                icon: CreditCard,
                title: "Payment Processing",
                description: "Integrated payment solutions with support for all major payment methods",
                color: "text-purple-600",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Bank-level encryption and PCI compliance for maximum data protection",
                color: "text-red-600",
              },
              {
                icon: Globe,
                title: "Multi-Location",
                description: "Centralized management for restaurant chains and franchise operations",
                color: "text-orange-600",
              },
              {
                icon: Zap,
                title: "High Performance",
                description: "Optimized for peak hours with lightning-fast transaction processing",
                color: "text-yellow-600",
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
                Why Choose <span className="text-gradient">Simphony</span>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Proven at Scale",
                    description: "Trusted by the world's largest restaurant chains and hospitality brands",
                  },
                  {
                    title: "Oracle Partnership",
                    description: "Direct partnership ensures latest features and enterprise-grade support",
                  },
                  {
                    title: "Seamless Integration",
                    description: "Works with your existing systems and third-party applications",
                  },
                  {
                    title: "Future-Ready",
                    description: "Regular updates and new features to stay ahead of industry trends",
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
                  { number: "1000+", label: "Active Locations", icon: Globe },
                  { number: "99.9%", label: "Uptime SLA", icon: Shield },
                  { number: "24/7", label: "Expert Support", icon: Clock },
                  { number: "50+", label: "Integrations", icon: Database },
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
            Ready to Experience <span className="text-accent">Simphony</span>?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Join the thousands of restaurants already using Simphony Oracle POS to streamline operations and boost
            profitability.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-10 py-4 text-lg font-semibold"
            >
              Schedule Demo
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-10 py-4 text-lg font-semibold bg-transparent"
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
                    <Link href="/products/simphony-pos" className="text-white flex items-center gap-2 group">
                      <ArrowRight className="h-3 w-3 opacity-100" />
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
