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
  TrendingUp,
  Users,
  Clock,
  DollarSign,
  Award,
  Quote,
  MapPin,
  Mail,
  Phone,
} from "lucide-react"

export default function SuccessStoriesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-blue-500/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-green-500/10 text-green-600">
              Customer Success
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
              Real <span className="text-gradient">Results</span> from
              <br />
              Real Restaurants
            </h1>
            <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-3xl mx-auto">
              Discover how restaurants around the world are transforming their operations and boosting revenue with
              Vitabyte's innovative technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Success Story */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-12 glass-effect animate-fade-in-up">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="secondary" className="mb-6 bg-green-500/10 text-green-600">
                  Featured Story
                </Badge>
                <h2 className="text-4xl font-bold mb-6 text-balance">
                  Bella Vista Increased Revenue by <span className="text-green-600">47%</span>
                </h2>
                <div className="flex items-center gap-2 mb-6 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>New York, NY • Fine Dining • 150 seats</span>
                </div>
                <blockquote className="text-xl text-muted-foreground mb-8 italic leading-relaxed">
                  <Quote className="h-6 w-6 text-accent mb-4" />
                  "Vitabyte's integrated POS and online ordering system completely transformed our operations. We went
                  from struggling with manual processes to having real-time insights that drive our business decisions."
                </blockquote>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white font-bold">
                    MR
                  </div>
                  <div>
                    <div className="font-semibold">Maria Rodriguez</div>
                    <div className="text-sm text-muted-foreground">Owner & General Manager</div>
                  </div>
                </div>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  Read Full Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: TrendingUp, label: "Revenue Increase", value: "47%", color: "text-green-600" },
                  { icon: Clock, label: "Order Processing", value: "60% Faster", color: "text-blue-600" },
                  { icon: Users, label: "Customer Satisfaction", value: "4.8/5", color: "text-purple-600" },
                  { icon: DollarSign, label: "Cost Savings", value: "$2,400/mo", color: "text-orange-600" },
                ].map((metric, index) => (
                  <Card key={index} className="p-6 text-center glass-effect hover-lift">
                    <metric.icon className={`h-8 w-8 mx-auto mb-3 ${metric.color}`} />
                    <div className={`text-2xl font-bold mb-1 ${metric.color}`}>{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </Card>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              More <span className="text-gradient">Success Stories</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              From quick-service to fine dining, see how restaurants of all sizes achieve remarkable results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "The Corner Café",
                location: "Austin, TX",
                type: "Quick Service",
                image: "/modern-cafe-interior.png",
                results: ["35% faster service", "25% revenue boost", "90% customer retention"],
                quote: "Our customers love the new ordering system. Lines are shorter and satisfaction is higher.",
                owner: "James Chen",
                color: "from-blue-500 to-cyan-500",
              },
              {
                name: "Nonna's Kitchen",
                location: "Chicago, IL",
                type: "Family Restaurant",
                image: "/cozy-italian-restaurant.png",
                results: ["40% online orders", "20% cost reduction", "4.9★ rating"],
                quote: "The analytics help us understand our customers better than ever before.",
                owner: "Giuseppe Rossi",
                color: "from-green-500 to-emerald-500",
              },
              {
                name: "Fusion Bistro",
                location: "San Francisco, CA",
                type: "Fine Dining",
                image: "/upscale-modern-restaurant.jpg",
                results: ["50% table turnover", "30% profit margin", "Zero order errors"],
                quote: "Vitabyte elevated our entire dining experience. Both staff and guests notice the difference.",
                owner: "Sarah Kim",
                color: "from-purple-500 to-pink-500",
              },
              {
                name: "Burger Junction",
                location: "Miami, FL",
                type: "Fast Casual",
                image: "/modern-burger-restaurant.jpg",
                results: ["3x online orders", "45% efficiency gain", "15% higher AOV"],
                quote: "We went from chaos to complete control of our operations in just weeks.",
                owner: "Mike Torres",
                color: "from-orange-500 to-red-500",
              },
              {
                name: "Green Garden",
                location: "Portland, OR",
                type: "Healthy Fast Food",
                image: "/healthy-food-restaurant-interior.jpg",
                results: ["60% mobile orders", "28% waste reduction", "5★ delivery rating"],
                quote: "The sustainability insights help us stay true to our green mission.",
                owner: "Emma Wilson",
                color: "from-teal-500 to-green-500",
              },
              {
                name: "Spice Route",
                location: "Seattle, WA",
                type: "Ethnic Cuisine",
                image: "/indian-restaurant-interior.png",
                results: ["55% repeat customers", "35% order accuracy", "22% revenue growth"],
                quote: "Our authentic flavors now come with modern efficiency thanks to Vitabyte.",
                owner: "Raj Patel",
                color: "from-yellow-500 to-orange-500",
              },
            ].map((story, index) => (
              <Card
                key={index}
                className="overflow-hidden glass-effect animate-scale-in hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={story.image || "/placeholder.svg"}
                    alt={story.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${story.color} opacity-20`} />
                  <Badge className="absolute top-4 left-4 bg-white/90 text-gray-800">{story.type}</Badge>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{story.name}</h3>
                  <div className="flex items-center gap-2 mb-4 text-muted-foreground text-sm">
                    <MapPin className="h-3 w-3" />
                    <span>{story.location}</span>
                  </div>
                  <blockquote className="text-muted-foreground italic mb-4 text-sm leading-relaxed">
                    "{story.quote}"
                  </blockquote>
                  <div className="text-sm font-medium mb-4">— {story.owner}</div>
                  <div className="space-y-2">
                    {story.results.map((result, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${story.color}`} />
                        <span className="text-muted-foreground">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Proven <span className="text-accent">Results</span> Across the Industry
            </h2>
            <p className="text-xl text-primary-foreground/90 text-pretty max-w-3xl mx-auto">
              Our customers consistently achieve remarkable improvements in efficiency, revenue, and customer
              satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, value: "42%", label: "Average Revenue Increase", color: "text-green-400" },
              { icon: Clock, value: "58%", label: "Faster Order Processing", color: "text-blue-400" },
              { icon: Users, value: "1000+", label: "Happy Restaurants", color: "text-purple-400" },
              { icon: Award, value: "4.9/5", label: "Customer Satisfaction", color: "text-yellow-400" },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-accent/20 rounded-full blur-lg" />
                  <stat.icon className={`relative h-12 w-12 mx-auto ${stat.color}`} />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
            Ready to Write Your <span className="text-gradient">Success Story</span>?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Join hundreds of restaurants that have transformed their operations and boosted their bottom line with
            Vitabyte.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 text-lg font-semibold hover-lift"
            >
              Start Your Journey
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-10 py-4 text-lg font-semibold hover-lift border-2 border-border hover:border-accent bg-transparent"
            >
              Schedule Demo
            </Button>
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
                    <Link href="/success-stories" className="text-white flex items-center gap-2 group">
                      <ArrowRight className="h-3 w-3 opacity-100" />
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
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/support"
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
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-400 text-sm">
                  © 2024 Vitabyte. All rights reserved. Transforming restaurant technology.
                </p>
                <div className="flex gap-6 text-sm text-slate-400">
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms of Service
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
