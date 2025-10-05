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
  Users,
  Target,
  Award,
  Globe,
  Zap,
  Shield,
  Clock,
  Mail,
  Phone,
  MapPin,
  Calendar,
  TrendingUp,
} from "lucide-react"
import Header from "@/components/Header"

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">      
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-accent/10 text-accent">
              Our Story
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
              About <span className="text-gradient">Vitabyte</span>
              <br />
             
            </h1>
            <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-3xl mx-auto">
             Vitabyte’s ultimate goal is enabling sustainable business growth and value creation for our clients. 
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {[
              { number: "2004", label: "Founded", icon: Calendar },
              { number: "21+", label: "Years Experience", icon: Clock },
              { number: "2500+", label: "Active Customers", icon: Users },
              { number: "99.9%", label: "Uptime SLA", icon: Shield },
            ].map((stat, index) => (
              <Card
                key={index}
                className="p-6 text-center glass-effect animate-scale-in hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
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
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
               A little bit  <span className="text-gradient">of History</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Established in 2004, Vitabyte Inc. adds value to our client companies by leveraging technology to meet business challenges. Our attention has been primarily on the hospitality industry, to which we provide Point of Sale and customer loyalty solutions helping restaurants to increase productivity and customer satisfaction and loyalty while improving control of their financial and resource tracking. This has enabled several of our customers to establish multiple locations using the same IT infrastructure.
              </p>
              <div className="flex items-center gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Focused Innovation</h3>
                  <p className="text-muted-foreground">Purpose-built solutions for the F&B industry</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-3xl p-8 border border-accent/20">
                <img
                  src="/modern-restaurant-technology-servers-data-center.jpg"
                  alt="Technology Infrastructure"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 border border-primary/20">
                <img
                  src="/hero-restaurant-technology.jpg"
                  alt="Restaurant Technology"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              What have <span className="text-gradient">we delivered</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
               Vitabyte provides dependable 24/7 technical onsite and remote support bringing peace of mind to our customers. Many of our customers claim that our level of support is unmatched. We also offer onsite training and educational videos to increase our customers’ know-how and troubleshooting skills.
              </p>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Global Impact</h3>
                  <p className="text-muted-foreground">Transforming restaurants worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
             Our <span className="text-gradient">Commitment</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            We utilize new and existing technologies to build integrated comprehensive solutions that streamline core business processes, enabling operational efficiency and subsequent profit increase. 
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Innovation First",
                description:
                  "We constantly push boundaries to deliver cutting-edge solutions that stay ahead of industry trends",
                color: "text-yellow-600",
              },
              {
                icon: Users,
                title: "Customer Success",
                description: "Our customers' success is our success. We're committed to their growth and profitability",
                color: "text-blue-600",
              },
              {
                icon: Shield,
                title: "Reliability",
                description:
                  "We build robust, secure systems that restaurants can depend on during their busiest hours",
                color: "text-green-600",
              },
              {
                icon: Award,
                title: "Excellence",
                description:
                  "We maintain the highest standards in everything we do, from product development to customer service",
                color: "text-purple-600",
              },
              {
                icon: Globe,
                title: "Partnership",
                description:
                  "We work closely with our clients as true partners, understanding their unique challenges and goals",
                color: "text-orange-600",
              },
              {
                icon: TrendingUp,
                title: "Growth Mindset",
                description: "We embrace continuous learning and improvement, both for ourselves and our customers",
                color: "text-red-600",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="p-8 glass-effect animate-scale-in hover-lift group text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-accent/10 rounded-full blur-lg group-hover:blur-xl transition-all duration-300" />
                  <value.icon
                    className={`relative h-12 w-12 mx-auto ${value.color} group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Our <span className="text-accent">Journey</span>
            </h2>
            <p className="text-xl text-primary-foreground/90 text-pretty max-w-3xl mx-auto">
              Two decades of innovation, growth, and partnership with the restaurant industry.
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                year: "2004",
                title: "Company Founded",
                description: "Vitabyte was established with a vision to revolutionize restaurant technology",
              },
              {
                year: "2008",
                title: "First Major Partnership",
                description: "Became an Oracle partner, expanding our enterprise capabilities",
              },
              {
                year: "2012",
                title: "Cloud Migration",
                description: "Pioneered cloud-based POS solutions for the restaurant industry",
              },
              {
                year: "2016",
                title: "Mobile Revolution",
                description: "Launched mobile-first solutions for modern restaurant operations",
              },
              {
                year: "2020",
                title: "Digital Transformation",
                description: "Accelerated online ordering and contactless solutions during the pandemic",
              },
              {
                year: "2024",
                title: "AI Integration",
                description: "Introducing AI-powered analytics and automation features",
              },
            ].map((milestone, index) => (
              <div
                key={index}
                className="flex gap-8 items-center animate-slide-in-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg">
                    {milestone.year.slice(-2)}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-primary-foreground/80 leading-relaxed">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
            Ready to <span className="text-gradient-animated">Partner</span> with Us?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Join thousands of restaurants that trust Vitabyte to power their operations and drive their success.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 text-lg font-semibold hover-lift"
              >
                Get in Touch
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/careers">
              <Button
                variant="outline"
                size="lg"
                className="px-10 py-4 text-lg font-semibold hover-lift border-2 border-border hover:border-accent bg-transparent"
              >
                Join Our Team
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
                    <Link href="/about" className="text-white flex items-center gap-2 group">
                      <ArrowRight className="h-3 w-3 opacity-100" />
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
