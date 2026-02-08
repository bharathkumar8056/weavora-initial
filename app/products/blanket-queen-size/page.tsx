"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Droplet, Wind, Zap } from "lucide-react"

export default function QueenSizeBlanketsPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Queen Size Blankets. Please provide details about pricing, colors, and minimum order quantity.",
      "_blank",
    )
  }

  const specifications = [
    { label: "Size", value: "Queen: 75x90 inches" },
    { label: "Material", value: "100% Premium Cotton" },
    { label: "Weight", value: "Lightweight & Breathable" },
    { label: "Weave", value: "Balanced Cotton Weave" },
    { label: "Care", value: "Machine Washable" },
    { label: "Usage", value: "All Seasons" },
  ]

  const benefits = [
    {
      icon: Droplet,
      title: "Superior Comfort",
      description: "100% pure cotton provides ultimate softness and breathability for all-night comfort.",
    },
    {
      icon: Wind,
      title: "Temperature Regulation",
      description: "Naturally regulates body temperature - warm in winter, cool in summer.",
    },
    {
      icon: Zap,
      title: "Durability",
      description: "Premium construction ensures the blanket maintains quality after multiple washes.",
    },
    {
      icon: Check,
      title: "Hypoallergenic",
      description: "Perfect for sensitive skin. Free from harmful chemicals and irritants.",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Product Hero */}
      <section className="pt-32 pb-16 bg-gradient-royal">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Premium Product</Badge>
              <h1 className="font-outfit font-bold text-4xl md:text-5xl mb-6 text-white text-balance">
                Queen Size Premium Blanket
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Experience ultimate luxury with our Queen Size blankets crafted from 100% pure cotton. The perfect balance of comfort and value for standard Queen beds.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">100% Pure Cotton Material</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">Size: 75x90 inches - Fits Queen Beds</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">Lightweight Yet Warm</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">All-Season Use</span>
                </div>
              </div>

              <Button
                onClick={handleGetQuote}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                Get Quote Now
              </Button>
            </div>

            <div className="relative">
              <img
                src="/blanket-queen-size-premium.jpg"
                alt="Queen Size Premium Blanket"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-3xl mb-12 text-center text-primary">Product Specifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specifications.map((spec, index) => (
              <Card key={index} className="border-0 shadow-md">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground text-sm font-semibold mb-2">{spec.label}</p>
                  <p className="text-primary font-semibold text-lg">{spec.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-3xl mb-12 text-center text-primary">Why Choose Our Queen Size Blankets</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="pt-8 text-center">
                    <Icon className="h-10 w-10 text-secondary mx-auto mb-4" />
                    <h3 className="font-semibold text-lg text-primary mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-outfit font-bold text-3xl mb-8 text-primary text-center">Product Details</h2>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Our Queen Size Premium Blanket is the ideal choice for those seeking quality without compromising on space efficiency. Perfect for individual sleepers or couples on standard Queen beds.
            </p>

            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-primary mb-4">Material Composition</h3>
              <p>
                Made with 100% premium cotton yarn, our blankets feature a balanced weave construction. The cotton is sourced from certified suppliers, ensuring purity and quality throughout the manufacturing process.
              </p>
            </div>

            <h3 className="font-semibold text-primary text-lg">Perfectly Sized for Queen Beds</h3>
            <p>
              At 75x90 inches, our Queen Size blankets are perfectly proportioned for standard Queen beds. The dimensions provide excellent coverage with ideal overhang, ensuring comfort for two adults.
            </p>

            <h3 className="font-semibold text-primary text-lg">All-Season Versatility</h3>
            <p>
              The lightweight yet warm construction makes these blankets ideal for use throughout the year. They adapt to seasonal changes, providing warmth in winter while remaining breathable during warmer months.
            </p>

            <h3 className="font-semibold text-primary text-lg">Built for Longevity</h3>
            <p>
              Our blankets are engineered to maintain their quality and appearance after numerous washes. The premium cotton construction resists pilling and fading, providing years of reliable comfort.
            </p>

            <h3 className="font-semibold text-primary text-lg">Easy Care & Maintenance</h3>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Machine wash in cold water for best results</li>
              <li>Use mild detergent to preserve softness</li>
              <li>Tumble dry on low heat or air dry for longevity</li>
              <li>Avoid bleach and fabric softeners</li>
              <li>Iron on medium heat if needed for crisp finish</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-white mb-6">Upgrade Your Bedding Today</h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Perfect for personal use or as thoughtful gifts. Inquire about bulk orders and wholesale pricing.
          </p>
          <Button
            onClick={handleGetQuote}
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            Request Quote & Sample
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
