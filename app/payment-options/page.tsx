"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CreditCard,
  Shield,
  Smartphone,
  RefreshCw,
  Globe,
  Lock,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Users,
  TrendingUp,
} from "lucide-react"

export default function VitaPayPage() {
  const [activeFeature, setActiveFeature] = useState(0)

  const features = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile Payments",
      description:
        "Payments are now easier than ever, with the VITAPAY Mobile Platform. Simply download the VITAPAY App to your mobile device, register with Transaction Services, connect the card reader… and you're all set!",
      benefits: ["Easy setup process", "Mobile-first design", "Instant transactions", "Works anywhere"],
    },
    {
      icon: <RefreshCw className="h-8 w-8" />,
      title: "Account Updater",
      description:
        "The innovative VITAPAY Account Updater automatically updates payment details in your software platform for customers who may have ongoing subscriptions, member profiles or other recurring purchases where payment methods have been stored.",
      benefits: ["Automatic updates", "Reduced failed payments", "Better customer retention", "Seamless experience"],
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Hosted Pay Page",
      description:
        "VITAPAY Hosted Pay Page offers a sophisticated hosted payment gateway that seamlessly integrates with your site design and is easily installed with any ecommerce shopping cart platform without the need for expensive SSL certificates. Avoid the significant cost of PCI compliance.",
      benefits: ["Easy integration", "No SSL costs", "PCI compliance handled", "Custom design"],
    },
    {
      icon: <Lock className="h-8 w-8" />,
      title: "Reduced Security Risks",
      description:
        "No need to keep credit card numbers on file for recurring transactions. With our FREE virtual terminal, you can process payments from any web-enabled device. Our secure terminal will safely store non-sensitive customer information and use tokens to submit payments with no risk to the merchant.",
      benefits: ["Token-based security", "Virtual terminal", "Safe storage", "Email notifications"],
    },
  ]

  const benefits = [
    { icon: <CheckCircle className="h-5 w-5" />, text: "No hidden fees" },
    { icon: <CheckCircle className="h-5 w-5" />, text: "No contracts required" },
    { icon: <CheckCircle className="h-5 w-5" />, text: "Transparent pricing" },
    { icon: <CheckCircle className="h-5 w-5" />, text: "Ethical processing" },
    { icon: <CheckCircle className="h-5 w-5" />, text: "30+ years experience" },
    { icon: <CheckCircle className="h-5 w-5" />, text: "24/7 support" },
  ]

  const stats = [
    { number: "30+", label: "Years Experience", icon: <TrendingUp className="h-6 w-6" /> },
    { number: "99.9%", label: "Uptime", icon: <Shield className="h-6 w-6" /> },
    { number: "24/7", label: "Support", icon: <Clock className="h-6 w-6" /> },
    { number: "1000+", label: "Happy Clients", icon: <Users className="h-6 w-6" /> },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container relative mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Star className="mr-2 h-4 w-4" />
                  Payment Solutions
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight text-balance lg:text-6xl">
                  VitaPay
                  <span className="block text-primary">Payment Processing</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                  We are here to help you and your business grow with vital payment solutions for all forms of
                  transactions. With over a combined of 30+ years in the processing credit cards and point-of-sale
                  business, Vitapay was established to target a niche market of merchants who are in need of transparent
                  and ethical credit card processing.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {benefits.slice(0, 6).map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="text-primary">{benefit.icon}</div>
                    <span className="text-muted-foreground">{benefit.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="group" asChild>
                  <Link href="/contact">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Learn More</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8">
                <img
                  src="/modern-payment-processing-terminal-with-credit-car.jpg"
                  alt="VitaPay Payment Processing"
                  className="w-full rounded-lg shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 rounded-lg bg-primary p-4 text-primary-foreground shadow-lg">
                  <CreditCard className="h-8 w-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About VitaPay Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Users className="mr-2 h-4 w-4" />
                  About VitaPay
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">Transparent & Ethical Processing</h2>
                <p className="text-lg text-muted-foreground text-pretty">
                  With over a combined of 30+ years in the processing credit cards and point-of-sale business, Vitapay
                  was established to target a niche market of merchants who are in need of transparent and ethical
                  credit card processing. With so many choices out there, Vitapay believes that helping the merchant
                  should be priority.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-background border">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="font-medium">No Hidden Fees</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-background border">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="font-medium">No Contracts</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-background border">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="font-medium">Transparent Pricing</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-background border">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="font-medium">Merchant Priority</span>
                </div>
              </div>

              <Button size="lg" className="group" asChild>
                <Link href="/contact">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <img
                src="/modern-payment-processing-terminal-with-credit-car.jpg"
                alt="VitaPay Processing Solutions"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 rounded-lg bg-primary p-4 text-primary-foreground shadow-lg">
                <CreditCard className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">Vital Payment Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Get a payment processing setup tailored to your needs, letting you save money, streamline operations and
              drive more sales.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className={`cursor-pointer transition-all duration-300 ${
                    activeFeature === index ? "border-primary shadow-lg scale-105" : "hover:border-primary/50"
                  }`}
                  onClick={() => setActiveFeature(index)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          activeFeature === index
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {feature.icon}
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:pl-8">
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg bg-primary text-primary-foreground">
                      {features[activeFeature].icon}
                    </div>
                    <CardTitle className="text-xl">{features[activeFeature].title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">{features[activeFeature].description}</p>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {features[activeFeature].benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full" asChild>
                    <Link href="/contact">
                      Get Started with {features[activeFeature].title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Support Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Shield className="mr-2 h-4 w-4" />
                  Security & Support
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
                  Secure Payment Processing with 24/7 Support
                </h2>
                <p className="text-lg text-muted-foreground text-pretty">
                  Your guests' data security is of paramount importance. Rest easy knowing that VitaPay is equipped with
                  the latest encryption and security features to protect sensitive information during payment
                  transactions. Now you can safely process sales and subscription payments via phone, mail order or
                  online.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Shield className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-lg">Secure Processing</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>
                      Latest encryption and security features protect all payment transactions with customizable email
                      alerts and notifications.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Clock className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-lg">24/7 Support</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>
                      At Vitabyte, we're more than just a technology provider. We're your partners in success. Our
                      dedicated support team is available around the clock.
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>

              <Button size="lg" className="group" asChild>
                <Link href="/contact">
                  Contact Sales
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <img
                src="/secure-payment-processing-dashboard-with-encryptio.jpg"
                alt="Secure Payment Processing"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-4 -left-4 rounded-lg bg-green-500 p-3 text-white shadow-lg">
                <Lock className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10" />
            <CardContent className="relative p-12 text-center">
              <div className="space-y-6 max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">Want to know more?</h2>
                <p className="text-xl text-muted-foreground text-pretty">
                  Get in touch with Vitabyte today. We will respond to you quickly, accurately and enthusiastically.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <Button size="lg" className="group" asChild>
                    <Link href="/contact">
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/contact">Contact Sales</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
