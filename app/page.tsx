"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ArrowRight,
  Menu,
  X,
  Star,
  Users,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  BarChart3,
  CreditCard,
  Database,
  Smartphone,
  Clock,
  Award,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import Image from "next/image"

export default function VitabytePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern">
        <div
          className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-accent/5"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        {/* Hero Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60 z-10" />
          <img
            src="/hero-restaurant-technology.jpg"
            alt="Modern Restaurant Technology"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 z-5">
          <div className="absolute top-20 left-10 w-3 h-3 bg-accent rounded-full animate-pulse opacity-60" />
          <div
            className="absolute top-40 right-20 w-2 h-2 bg-primary rounded-full animate-pulse opacity-40"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-40 left-20 w-4 h-4 bg-accent/40 rounded-full animate-pulse opacity-50"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute bottom-20 right-10 w-3 h-3 bg-primary/50 rounded-full animate-pulse opacity-60"
            style={{ animationDelay: "0.5s" }}
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left animate-fade-in-up">
              <Badge
                variant="secondary"
                className="mb-6 text-sm px-4 py-2 bg-accent/10 text-accent border-accent/20 animate-pulse-glow"
              >
                Next-Generation F&B Technology
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
                <span className="text-gradient-animated">All-in-one</span>
                <br />
                <span className="text-foreground">F&B</span>
                <br />
                <span className="text-muted-foreground">Platform</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl text-pretty leading-relaxed">
               Vitalyte provides technology solutions and services to a variety of small-medium sized businesses as well as individual professionals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/products">
                  <Button
                    size="lg"
                    className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold hover-lift w-full sm:w-auto"
                  >
                    Explore Platform
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </Button>
                </Link>
               
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-accent" />
                  <span>Oracle Partner</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-accent" />
                  <span>Enterprise Security</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-accent" />
                  <span>2500+ Customers</span>
                </div>
              </div>
            </div>

            {/* Right Content - Feature Cards */}
            <div className="relative animate-slide-in-right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: BarChart3,
                    title: "Advanced Analytics",
                    desc: "Real-time insights & reporting",
                    color: "bg-blue-500/10 text-blue-600",
                  },
                  {
                    icon: CreditCard,
                    title: "Unified Payments",
                    desc: "Seamless payment processing",
                    color: "bg-green-500/10 text-green-600",
                  },
                  {
                    icon: Database,
                    title: "Cloud Infrastructure",
                    desc: "Scalable & secure platform",
                    color: "bg-purple-500/10 text-purple-600",
                  },
                  {
                    icon: Smartphone,
                    title: "Mobile Ready",
                    desc: "Access anywhere, anytime",
                    color: "bg-orange-500/10 text-orange-600",
                  },
                ].map((feature, index) => (
                  <Card
                    key={index}
                    className="p-6 glass-effect-enhanced animate-scale-in hover-lift group cursor-pointer border-border/50"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div
                      className={`inline-flex p-3 rounded-lg mb-4 ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-primary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </section>

      <section className="py-20 bg-muted/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "2004", label: "Founded Year", icon: Star },
              { number: "21", label: "Years in Business", icon: TrendingUp },
              { number: "2500+", label: "Active Customers", icon: Users },
              { number: "99.9%", label: "Uptime Guarantee", icon: Shield },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-scale-in hover-lift p-6 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-accent/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300" />
                  <stat.icon className="relative h-8 w-8 mx-auto text-accent group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-muted-foreground text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-6">
                Streamlined Operations
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 text-balance">

Bluid for Restaurants                 <span className="text-gradient"> Designed for scale</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Vitabyte was founded to solve a real problem in the hospitality industry: fragmented systems that can’t scale. Since 2004, we’ve delivered enterprise-grade point-of-sale solutions that integrate payments, order management, analytics, and customer experiences — all under one platform. We help growing restaurants, groups, and franchises operate faster, smarter, and more profitably across every location and every shift.
              </p>
              <Link href="/products">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Zap, title: "Lightning Fast", desc: "Optimized for peak performance" },
                  { icon: Shield, title: "Enterprise Security", desc: "Bank-level data protection" },
                  { icon: Globe, title: "Global Scale", desc: "Trusted worldwide" },
                  { icon: Users, title: "Expert Support", desc: "24/7 dedicated assistance" },
                ].map((feature, index) => (
                  <Card
                    key={index}
                    className="p-6 glass-effect animate-scale-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <feature.icon className="h-8 w-8 text-accent mb-4" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-6">
                Comprehensive Services
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 text-balance">Purpose-Built for the Demands of F&B</h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
            At Vitabyte, quality means reliability, speed, and control. Every product and service is tailored to the operational realities of restaurants, bars, cafés, and chains — not generic templates.
Our ability to customize complex workflows, deploy advanced reporting, and integrate modern payment infrastructure makes us a trusted partner to thousands of locations.
              </p>
              <Link href="/contact">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <Image src="/step-2-home.jpg" alt="image" width={150} height={300} className="w-auto max-h-[297.81]"/>
            </div>
          </div>
        </div>
      </section>

    

      {/* Mission Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative animate-slide-in-left">
              <div className="aspect-square bg-primary-foreground/10 rounded-2xl overflow-hidden border border-primary-foreground/20">
                <img
                  src="/modern-restaurant-technology-servers-data-center.jpg"
                  alt="Technology Infrastructure"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">21+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
                What is our
                <br />
                <span className="text-accent">Mission</span>
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8 text-pretty leading-relaxed">
              Vitalyte’s mission is to enable restaurant groups and hospitality brands to scale profitably with a unified technology backbone. By eliminating the complexity of disconnected POS, payment, and operations software, we help our clients deliver better service, streamline costs, and gain total operational visibility — all while staying focused on what they do best: serving guests.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/about">
                  <Button
                    variant="secondary"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-6 py-3"
                  >
                    Our Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-6 py-3 bg-transparent"
                >
                  View Timeline
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
            Ready to <span className="text-gradient-animated">Transform</span> Your Business?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Join thousands of restaurants already using Vitabyte to streamline operations, increase efficiency, and
            accelerate growth in the competitive F&B industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 text-lg font-semibold hover-lift"
            >
             Explore platforme 
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
          
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
        </div>

        <div className="relative z-10">
          {/* Main Footer Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Oracle Partner Badge */}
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
              {/* Company Info */}
              <div className="lg:col-span-2">
                <div className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Vitabyte
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-md">
                  Transforming the future of food & beverage technology with innovative solutions for modern
                  restaurants.
                </p>

                {/* Contact Info */}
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

              {/* Products */}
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

              {/* Company */}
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

              {/* Support */}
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

            {/* Bottom Section */}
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
