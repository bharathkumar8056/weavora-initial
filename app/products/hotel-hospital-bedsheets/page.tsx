"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Shield, Heart } from "lucide-react"

export default function HotelHospitalBedsheetsPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Hotel and Hospital Bedsheets. Please provide details about pricing, thread counts, and bulk ordering.",
      "_blank",
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Product Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-royal">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Institutional Grade</Badge>
              <h1 className="font-outfit font-bold text-5xl md:text-6xl mb-6 text-white text-balance">
                Hotel & Hospital Bedsheets
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Professional-grade bedsheets designed specifically for hospitality and medical facilities. Superior durability and comfort for commercial use.
              </p>
              <p className="text-lg text-white/80 mb-8">
                High thread count, institutional strength, and easy maintenance for demanding environments.
              </p>
              <Button
                onClick={handleGetQuote}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8"
              >
                Get Quote Now
              </Button>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/hotel-hospital-bedsheets-lifestyle.jpg"
                  alt="Hotel and Hospital Bedsheets"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Hotel & Hospital Bedsheets?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Professional quality built for institutional demands</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Institutional Grade", desc: "Built for high-frequency washing" },
              { icon: Heart, title: "Premium Comfort", desc: "Exceptional softness and comfort" },
              { icon: Zap, title: "Durability", desc: "Superior longevity under commercial use" },
              { icon: Check, title: "Easy Maintenance", desc: "Designed for quick cleaning cycles" },
            ].map((item, idx) => (
              <Card key={idx} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <item.icon className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Specifications - Enhanced Design */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-4xl text-primary mb-12 text-center">Product Specifications</h2>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Thread Count & Quality Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Thread Count Options</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">High Thread Count (400 TC)</p>
                    <p className="text-muted-foreground">Premium softness with institutional durability</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Standard Institutional (250-300 TC)</p>
                    <p className="text-muted-foreground">Perfect balance of comfort and commercial durability</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Economy Grade (180-200 TC)</p>
                    <p className="text-muted-foreground">Cost-effective for high-volume facilities</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Professional Features Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Professional Features</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {[
                    "Reinforced seams for durability",
                    "Shrink-resistant treatment",
                    "Stain-resistant finishes available",
                    "Hypoallergenic 100% cotton",
                    "Color retention after multiple washes",
                    "Quick-dry properties",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Commercial Use Benefits */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Designed for Commercial Environments</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-3">Hotels & Hospitality</h3>
                  <p className="text-muted-foreground">
                    Perfect for luxury hotels, resorts, and guest houses. Our bedsheets maintain their appearance and comfort even with frequent laundering.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-3">Hospitals & Healthcare</h3>
                  <p className="text-muted-foreground">
                    Meet medical facility standards with hypoallergenic materials and enhanced durability for frequent sterilization cycles.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-3">Institutional Facilities</h3>
                  <p className="text-muted-foreground">
                    Suitable for dormitories, nursing homes, and other institutional settings requiring commercial-grade bedding.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Product Images Gallery */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-4xl text-primary mb-12 text-center">Product Gallery</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/assets/hotel-bedsheet.jpeg"
                alt="Hotel Hospital Bedsheets"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Professional Grade</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/hotel-hospital-bedsheets-lifestyle.jpg"
                alt="Perfectly Made Hospital Bed"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Lifestyle Photo</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/textile-quality-craftsmanship.jpg"
                alt="Fabric Quality"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Quality Standard</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Instructions */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Care Instructions for Commercial Use</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Washing & Sterilization</h3>
                    <p className="text-muted-foreground">
                      Designed for commercial laundry cycles. Machine wash in warm water with institutional detergent. Can withstand high-temperature cycles for sterilization in healthcare settings.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Drying</h3>
                    <p className="text-muted-foreground">
                      Tumble dry on medium to high heat. Our bedsheets dry quickly, reducing laundry turnaround time. Suitable for industrial dryers used in commercial laundry facilities.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Maintenance Tips</h3>
                    <p className="text-muted-foreground">
                      Regular washing actually improves softness over time. Avoid over-softening agents as they can reduce absorbency. Store in clean, dry conditions for optimal longevity.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Professional Bedding for Your Facility</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Invest in institutional-grade bedsheets that deliver comfort, durability, and value. Perfect for hotels, hospitals, and commercial facilities.
          </p>
          <Button
            onClick={handleGetQuote}
            size="lg"
            className="bg-white hover:bg-white/90 text-primary font-semibold px-8"
          >
            Request Bulk Quote
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
