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
  Settings,
  Users,
  Headphones,
  BookOpen,
  Wrench,
  Shield,
  CheckCircle,
  Star,
  MapPin,
  Mail,
  Phone,
  Zap,
  Target,
  TrendingUp,
} from "lucide-react"

export default function ServicesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-blue-500/10 text-blue-600">
              Professional Services
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
              Our <span className="text-gradient">Service</span> 
              <br />
          
            </h1>
            <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-3xl mx-auto">
              Vitabyte provides technology solutions and services to a variety of small-medium sized businesses as well as individual professionals
            </p>
            
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              What <span className="text-gradient">we do </span> 
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
We utilize new and existing technologies to build integrated comprehensive solutions that streamline core business processes, enabling operational efficiency and subsequent profit increase. We observe our customer’s workflow and business needs and create a unique and complete solution for each that consists of a green IT infrastructure, disaster recovery plan, customized applications and marketing tools.          </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Settings,
                title: "Implementation & Setup",
                description:
                  "Complete system installation, configuration, and customization tailored to your restaurant's unique needs.",
                features: ["Hardware installation", "Software configuration", "Menu setup", "Staff account creation"],
                color: "text-blue-600",
                bgColor: "bg-blue-500/10",
              },
              {
                icon: Users,
                title: "Staff Training",
                description: "Comprehensive training programs to ensure your team masters every aspect of the system.",
                features: ["On-site training", "Video tutorials", "User manuals", "Certification programs"],
                color: "text-green-600",
                bgColor: "bg-green-500/10",
              },
              {
                icon: Headphones,
                title: "24/7 Support",
                description: "Round-the-clock technical support to keep your restaurant running smoothly.",
                features: ["Phone support", "Live chat", "Remote assistance", "Emergency response"],
                color: "text-purple-600",
                bgColor: "bg-purple-500/10",
              },
              {
                icon: Wrench,
                title: "Maintenance & Updates",
                description: "Regular system maintenance and updates to ensure optimal performance and security.",
                features: ["Software updates", "Security patches", "Performance optimization", "Backup management"],
                color: "text-orange-600",
                bgColor: "bg-orange-500/10",
              },
              {
                icon: BookOpen,
                title: "Consulting Services",
                description: "Strategic guidance to optimize your restaurant operations and maximize ROI.",
                features: ["Workflow optimization", "Best practices", "Performance analysis", "Growth strategies"],
                color: "text-teal-600",
                bgColor: "bg-teal-500/10",
              },
              {
                icon: Shield,
                title: "Data Security",
                description: "Comprehensive security measures to protect your business and customer data.",
                features: ["PCI compliance", "Data encryption", "Security audits", "Backup solutions"],
                color: "text-red-600",
                bgColor: "bg-red-500/10",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="p-8 glass-effect animate-scale-in hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative inline-block mb-6">
                  <div
                    className={`absolute inset-0 ${service.bgColor} rounded-full blur-lg group-hover:blur-xl transition-all duration-300`}
                  />
                  <service.icon
                    className={`relative h-12 w-12 ${service.color} group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className={`h-4 w-4 ${service.color}`} />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Our <span className="text-gradient">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              A proven methodology that ensures successful implementation and long-term success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We analyze your current operations, identify pain points, and understand your goals.",
                icon: Target,
                color: "text-blue-600",
              },
              {
                step: "02",
                title: "Planning",
                description: "Create a detailed implementation plan with timelines, milestones, and success metrics.",
                icon: BookOpen,
                color: "text-green-600",
              },
              {
                step: "03",
                title: "Implementation",
                description: "Deploy and configure your system with minimal disruption to your daily operations.",
                icon: Zap,
                color: "text-purple-600",
              },
              {
                step: "04",
                title: "Optimization",
                description: "Fine-tune performance, train staff, and ensure you're getting maximum value.",
                icon: TrendingUp,
                color: "text-orange-600",
              },
            ].map((process, index) => (
              <Card
                key={index}
                className="p-8 glass-effect animate-slide-in-up hover-lift group text-center relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div
                    className={`w-8 h-8 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center text-white text-sm font-bold`}
                  >
                    {process.step}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="relative inline-block mb-6">
                    <div className="absolute inset-0 bg-accent/10 rounded-full blur-lg group-hover:blur-xl transition-all duration-300" />
                    <process.icon
                      className={`relative h-12 w-12 mx-auto ${process.color} group-hover:scale-110 transition-transform duration-300`}
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                    {process.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{process.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Tiers */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Support <span className="text-gradient">Plans</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Choose the level of support that best fits your restaurant's needs and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Essential",
                price: "$99",
                period: "/month",
                description: "Perfect for small restaurants getting started",
                features: [
                  "Business hours support",
                  "Email & chat support",
                  "Basic training materials",
                  "Software updates",
                  "Online documentation",
                ],
                popular: false,
                color: "border-border",
                buttonClass: "bg-muted hover:bg-muted/80 text-foreground",
              },
              {
                name: "Professional",
                price: "$199",
                period: "/month",
                description: "Ideal for growing restaurants with higher volume",
                features: [
                  "24/7 phone support",
                  "Priority response",
                  "On-site training",
                  "Performance monitoring",
                  "Custom reporting",
                  "Dedicated account manager",
                ],
                popular: true,
                color: "border-accent",
                buttonClass: "bg-accent hover:bg-accent/90 text-accent-foreground",
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                description: "Comprehensive support for restaurant chains",
                features: [
                  "White-glove service",
                  "Custom integrations",
                  "Advanced analytics",
                  "Multi-location management",
                  "SLA guarantees",
                  "Strategic consulting",
                ],
                popular: false,
                color: "border-border",
                buttonClass: "bg-primary hover:bg-primary/90 text-primary-foreground",
              },
            ].map((plan, index) => (
              <Card
                key={index}
                className={`p-8 glass-effect animate-scale-in hover-lift group relative ${plan.color} ${
                  plan.popular ? "border-2 scale-105" : "border"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground">
                    Most Popular
                  </Badge>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1 mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${plan.buttonClass} font-semibold group-hover:scale-105 transition-transform duration-300`}
                >
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              What Our <span className="text-gradient">Customers Say</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Don't just take our word for it. Here's what restaurant owners say about our services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Owner, The Garden Bistro",
                content:
                  "The implementation was seamless and the training was exceptional. Our staff was up and running in no time.",
                rating: 5,
                avatar: "SJ",
              },
              {
                name: "Mike Chen",
                role: "Manager, Dragon Palace",
                content:
                  "24/7 support has been a game-changer. Whenever we have an issue, they're there to help immediately.",
                rating: 5,
                avatar: "MC",
              },
              {
                name: "Lisa Rodriguez",
                role: "Owner, Café Luna",
                content: "The consulting services helped us optimize our workflow and increase efficiency by 40%.",
                rating: 5,
                avatar: "LR",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 glass-effect animate-fade-in-up hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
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
                    <Link href="/services" className="text-white flex items-center gap-2 group">
                      <ArrowRight className="h-3 w-3 opacity-100" />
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
