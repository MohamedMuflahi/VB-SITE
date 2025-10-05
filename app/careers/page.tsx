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
  MapPin,
  Clock,
  Users,
  Heart,
  Coffee,
  Laptop,
  GraduationCap,
  TrendingUp,
  Mail,
  Phone,
  Briefcase,
} from "lucide-react"
import Header from "@/components/Header"

export default function CareersPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-accent/10 text-accent">
              Join Our Team
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight">
              Build the <span className="text-gradient">Future</span> of
              <br />
              Restaurant Technology
            </h1>
            <p className="text-xl text-muted-foreground mb-12 text-pretty leading-relaxed max-w-3xl mx-auto">
              Join a passionate team of innovators, engineers, and problem-solvers who are transforming how restaurants
              operate around the world.
            </p>
            <Button
              size="lg"
              className="btn-primary-enhanced bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 text-lg font-semibold hover-lift"
            >
              View Open Positions
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Work Here */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Why <span className="text-gradient">Vitabyte</span>?
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              We believe great people do their best work when they're supported, challenged, and inspired.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Work-Life Balance",
                description: "Flexible schedules, remote work options, and unlimited PTO to recharge",
                color: "text-red-600",
              },
              {
                icon: TrendingUp,
                title: "Career Growth",
                description: "Clear advancement paths with mentorship and professional development opportunities",
                color: "text-green-600",
              },
              {
                icon: Users,
                title: "Collaborative Culture",
                description: "Work with talented, passionate people who support each other's success",
                color: "text-blue-600",
              },
              {
                icon: Laptop,
                title: "Cutting-Edge Tech",
                description: "Work with the latest technologies and tools in a modern development environment",
                color: "text-purple-600",
              },
              {
                icon: Coffee,
                title: "Great Perks",
                description: "Competitive salary, equity, health benefits, and a fully stocked kitchen",
                color: "text-orange-600",
              },
              {
                icon: GraduationCap,
                title: "Learning Budget",
                description: "Annual budget for conferences, courses, and certifications to grow your skills",
                color: "text-teal-600",
              },
            ].map((benefit, index) => (
              <Card
                key={index}
                className="p-8 glass-effect animate-scale-in hover-lift group text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-accent/10 rounded-full blur-lg group-hover:blur-xl transition-all duration-300" />
                  <benefit.icon
                    className={`relative h-12 w-12 mx-auto ${benefit.color} group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Open <span className="text-gradient">Positions</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              We're always looking for talented individuals to join our growing team.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Senior Full-Stack Engineer",
                department: "Engineering",
                location: "San Francisco, CA / Remote",
                type: "Full-time",
                description:
                  "Lead development of our next-generation POS platform using React, Node.js, and cloud technologies.",
              },
              {
                title: "Product Manager",
                department: "Product",
                location: "San Francisco, CA",
                type: "Full-time",
                description:
                  "Drive product strategy and roadmap for our restaurant technology solutions, working closely with customers and engineering teams.",
              },
              {
                title: "UX/UI Designer",
                department: "Design",
                location: "Remote",
                type: "Full-time",
                description:
                  "Create intuitive, beautiful interfaces for restaurant operators using our design system and user research insights.",
              },
              {
                title: "Customer Success Manager",
                department: "Customer Success",
                location: "Chicago, IL / Remote",
                type: "Full-time",
                description:
                  "Help restaurant customers maximize value from our platform through onboarding, training, and ongoing support.",
              },
              {
                title: "DevOps Engineer",
                department: "Engineering",
                location: "Remote",
                type: "Full-time",
                description:
                  "Build and maintain our cloud infrastructure, CI/CD pipelines, and monitoring systems for high-availability services.",
              },
            ].map((job, index) => (
              <Card
                key={index}
                className="p-8 glass-effect animate-slide-in-left hover-lift group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold group-hover:text-accent transition-colors duration-300">
                        {job.title}
                      </h3>
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        {job.department}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{job.description}</p>
                    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4" />
                        <span>{job.department}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group-hover:scale-105 transition-transform duration-300">
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">Don't see a role that fits? We'd still love to hear from you!</p>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg font-semibold hover-lift border-2 border-border hover:border-accent bg-transparent"
            >
              Send Us Your Resume
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance leading-tight">
            Ready to <span className="text-accent">Join</span> Our Team?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Take the next step in your career and help us build the future of restaurant technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-10 py-4 text-lg font-semibold"
            >
              Browse Jobs
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-10 py-4 text-lg font-semibold bg-transparent"
              >
                Contact HR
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
                    <Link href="/careers" className="text-white flex items-center gap-2 group">
                      <ArrowRight className="h-3 w-3 opacity-100" />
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
