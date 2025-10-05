"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Info } from "lucide-react"

export default function POSQuoteForm() {
  const [establishmentType, setEstablishmentType] = useState("")
  const [locations, setLocations] = useState("")

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 mt-16">
      <div className="mx-auto max-w-5xl border-4 border-primary bg-background p-8 md:p-12">
        <h1 className="mb-8 text-center text-2xl font-bold text-primary">Request Quote for Point of Sale System</h1>

        {/* POS Requirements Section */}
        <section className="mb-8 border-2 border-primary p-6">
          <h2 className="mb-4 text-lg font-bold text-primary">POS Requirements for your Establishment(s)</h2>

          <div className="mb-6 grid gap-6 md:grid-cols-2">
            {/* Establishment Type */}
            <div>
              <Label className="mb-3 block font-bold text-primary">Establishment Type</Label>
              <RadioGroup value={establishmentType} onValueChange={setEstablishmentType}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="restaurant" id="restaurant" />
                  <Label htmlFor="restaurant" className="font-normal">
                    Restaurant
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fine-dining" id="fine-dining" />
                  <Label htmlFor="fine-dining" className="font-normal">
                    Fine Dining
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fast-casual" id="fast-casual" />
                  <Label htmlFor="fast-casual" className="font-normal">
                    Fast Casual
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cafe-bakery" id="cafe-bakery" />
                  <Label htmlFor="cafe-bakery" className="font-normal">
                    Cafe & Bakery
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Number of Locations */}
            <div>
              <Label className="mb-3 block font-bold text-primary">Number of Locations</Label>
              <RadioGroup value={locations} onValueChange={setLocations}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1" id="loc-1" />
                  <Label htmlFor="loc-1" className="font-normal">
                    1
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="10-25" id="loc-10-25" />
                  <Label htmlFor="loc-10-25" className="font-normal">
                    10-25
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="50+" id="loc-50plus" />
                  <Label htmlFor="loc-50plus" className="font-normal">
                    50+
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <RadioGroup>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="national-dining" id="national-dining" />
                  <Label htmlFor="national-dining" className="font-normal">
                    National Dining
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="bar-nightclub" id="bar-nightclub" />
                  <Label htmlFor="bar-nightclub" className="font-normal">
                    Bar & Night club
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="enterprise" id="enterprise" />
                  <Label htmlFor="enterprise" className="font-normal">
                    Enterprise
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <RadioGroup>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="25-50" id="loc-25-50" />
                  <Label htmlFor="loc-25-50" className="font-normal">
                    25-50
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="50-more" id="loc-50-more" />
                  <Label htmlFor="loc-50-more" className="font-normal">
                    50 or More
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          {/* Number Inputs */}
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="pos-stations" className="mb-2 block font-bold text-primary">
                Total Number of POS Stations
              </Label>
              <Input id="pos-stations" type="number" defaultValue="0" className="border-2 border-primary bg-input" />
            </div>
            <div>
              <Label htmlFor="tablets" className="mb-2 block font-bold text-primary">
                Total Number of Tablets
              </Label>
              <Input id="tablets" type="number" defaultValue="0" className="border-2 border-primary bg-input" />
            </div>
            <div>
              <Label htmlFor="handhelds" className="mb-2 block font-bold text-primary">
                Total Number of Handheld Devices
              </Label>
              <Input id="handhelds" type="number" defaultValue="0" className="border-2 border-primary bg-input" />
            </div>
          </div>

          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="cash-drawers" className="mb-2 block font-bold text-primary">
                Total Number of Cash Drawers
              </Label>
              <Input id="cash-drawers" type="number" defaultValue="0" className="border-2 border-primary bg-input" />
            </div>
            <div>
              <Label htmlFor="controllers" className="mb-2 block font-bold text-primary">
                Required Controllers/Terminals?
              </Label>
              <Select>
                <SelectTrigger className="border-2 border-primary bg-input">
                  <SelectValue placeholder="--- Select ---" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="gift-cards" className="mb-2 block font-bold text-primary">
                Gift Cards ?
              </Label>
              <Select>
                <SelectTrigger className="border-2 border-primary bg-input">
                  <SelectValue placeholder="--- Select ---" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <Label htmlFor="business-type" className="mb-2 block font-bold text-primary">
                Name/Business Type (Site)?
              </Label>
              <Select>
                <SelectTrigger className="border-2 border-primary bg-input">
                  <SelectValue placeholder="--- Select ---" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="restaurant">Restaurant</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="credit-card" className="mb-2 block font-bold text-primary">
                Credit Card Processing
              </Label>
              <Select>
                <SelectTrigger className="border-2 border-primary bg-input">
                  <SelectValue placeholder="--- Select ---" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="integrated">Integrated</SelectItem>
                  <SelectItem value="standalone">Standalone</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="loyalty-cards" className="mb-2 block font-bold text-primary">
                Gift & Loyalty Cards ?
              </Label>
              <Select>
                <SelectTrigger className="border-2 border-primary bg-input">
                  <SelectValue placeholder="--- Select ---" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Additional Hardware Requirements */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-bold text-primary">Additional Hardware Requirements</h2>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="flex items-center space-x-2">
              <Checkbox id="kitchen-displays" />
              <Label htmlFor="kitchen-displays" className="font-normal">
                Kitchen Displays
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="customer-display" />
              <Label htmlFor="customer-display" className="font-normal">
                Customer Display Screens
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="sign-screen" />
              <Label htmlFor="sign-screen" className="font-normal">
                Sign on The Screen
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="emv-reader" />
              <Label htmlFor="emv-reader" className="font-normal">
                EMV Reader Standalone
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="floor-pad" />
              <Label htmlFor="floor-pad" className="font-normal">
                Floor Pad Modules
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="handheld-cards" />
              <Label htmlFor="handheld-cards" className="font-normal">
                Handheld Cards
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="self-checkout" />
              <Label htmlFor="self-checkout" className="font-normal">
                Self Checkout Kiosk
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="qr-scanners" />
              <Label htmlFor="qr-scanners" className="font-normal">
                HD Cash / QR Code Scanners
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="tablet-stands" />
              <Label htmlFor="tablet-stands" className="font-normal">
                Tablet Stands
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="caller-system" />
              <Label htmlFor="caller-system" className="font-normal">
                Integrated Caller Caller System
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="network-setup" />
              <Label htmlFor="network-setup" className="font-normal">
                Network Setup
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="label-1" />
              <Label htmlFor="label-1" className="font-normal">
                Label #1
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="mobile-reporting" />
              <Label htmlFor="mobile-reporting" className="font-normal">
                Mobile and Muti Reporting
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="byod" />
              <Label htmlFor="byod" className="font-normal">
                BYOD
              </Label>
            </div>
          </div>
        </section>

        {/* Online & Mobile Ordering */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-bold text-primary">Online & Mobile Ordering</h2>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="flex items-center space-x-2">
              <Checkbox id="grubhub" />
              <Label htmlFor="grubhub" className="font-normal">
                GrubHub / Seamless Web
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="doordash" />
              <Label htmlFor="doordash" className="font-normal">
                DoorDash
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="ubereats" />
              <Label htmlFor="ubereats" className="font-normal">
                UberEats
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="postmates" />
              <Label htmlFor="postmates" className="font-normal">
                Postmates
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="uber" />
              <Label htmlFor="uber" className="font-normal">
                Uber
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="other" />
              <Label htmlFor="other" className="font-normal">
                Other
              </Label>
            </div>
          </div>
        </section>

        {/* Communication and Installation Requirements */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-bold text-primary">Communication and Installation Requirements</h2>
          <div className="mb-4 grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="pos-brand" className="mb-2 block font-bold text-primary">
                POS Brand Preference
              </Label>
              <Select>
                <SelectTrigger className="border-2 border-primary bg-input">
                  <SelectValue placeholder="--- Select ---" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="square">Square</SelectItem>
                  <SelectItem value="toast">Toast</SelectItem>
                  <SelectItem value="clover">Clover</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="onsite-consultation" className="mb-2 block font-bold text-primary">
                Do your require Onsite Consultation?
              </Label>
              <Select>
                <SelectTrigger className="border-2 border-primary bg-input">
                  <SelectValue placeholder="--- Select ---" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mb-4">
            <Label htmlFor="onsite-installation" className="mb-2 block font-bold text-primary">
              Do you require on-site installation?
            </Label>
            <Select>
              <SelectTrigger className="border-2 border-primary bg-input">
                <SelectValue placeholder="--- Select ---" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mb-4 grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="call-date" className="mb-2 block font-bold text-primary">
                Pick a Date to Call
              </Label>
              <div className="relative">
                <Input id="call-date" type="text" className="border-2 border-primary bg-input pr-10" />
                <Calendar className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-accent" />
              </div>
            </div>
            <div>
              <Label htmlFor="call-time" className="mb-2 block font-bold text-primary">
                Pick a Time to Call
              </Label>
              <Input id="call-time" type="text" className="border-2 border-primary bg-input" />
            </div>
          </div>

          <div className="mb-4">
            <Label htmlFor="recommended-by" className="mb-2 flex items-center gap-2 font-bold text-primary">
              Recommended by:
              <Info className="h-4 w-4 text-accent" />
            </Label>
            <Input id="recommended-by" type="text" className="border-2 border-primary bg-input" />
          </div>

          <div className="mb-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-600" />
              <Label className="font-bold text-primary">Provide any additional requests if applicable</Label>
            </div>
            <textarea
              className="mt-2 w-full border-2 border-primary bg-input p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              rows={4}
            />
          </div>
        </section>

        {/* Business and Personal Information */}
        <div className="mb-8 grid gap-8 md:grid-cols-2">
          <section>
            <h2 className="mb-4 text-lg font-bold text-primary">Business Information</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="business-name" className="mb-2 flex items-center gap-2 font-bold text-primary">
                  <span className="text-accent">👤</span> Business Name
                </Label>
                <Input id="business-name" type="text" className="border-2 border-primary bg-input" />
              </div>
              <div>
                <Label htmlFor="business-phone" className="mb-2 flex items-center gap-2 font-bold text-primary">
                  <span className="text-accent">📞</span> Business Phone Number
                </Label>
                <Input id="business-phone" type="tel" className="border-2 border-primary bg-input" />
              </div>
              <div>
                <Label htmlFor="business-address" className="mb-2 flex items-center gap-2 font-bold text-primary">
                  <span className="text-accent">📍</span> Business Address
                </Label>
                <Input id="business-address" type="text" className="border-2 border-primary bg-input" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-bold text-primary">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="full-name" className="mb-2 flex items-center gap-2 font-bold text-primary">
                  <span className="text-accent">👤</span> Full Name
                </Label>
                <Input id="full-name" type="text" className="border-2 border-primary bg-input" />
              </div>
              <div>
                <Label htmlFor="mobile-number" className="mb-2 flex items-center gap-2 font-bold text-primary">
                  <span className="text-accent">📱</span> Mobile Number
                </Label>
                <Input id="mobile-number" type="tel" className="border-2 border-primary bg-input" />
              </div>
              <div>
                <Label htmlFor="email" className="mb-2 flex items-center gap-2 font-bold text-primary">
                  <span className="text-accent">✉️</span> E-mail
                </Label>
                <Input id="email" type="email" className="border-2 border-primary bg-input" />
              </div>
            </div>
          </section>
        </div>

        {/* Submit Button */}
        <Button className="w-full bg-accent py-6 text-lg font-bold text-accent-foreground hover:bg-accent/90">
          Submit
        </Button>
      </div>
    </div>
  )
}
