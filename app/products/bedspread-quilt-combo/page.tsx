"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Package, Sparkles, Zap } from "lucide-react"

export default function BedspreadsComboPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Bedspread/Quilt Combo Sets. Please provide details about pricing, color options, and delivery.",
      "_blank",
    )
  }

  const specifications = [
    { label: "Set Includes", value: "1 Quilt + 2 Pillow Shams" },
    { label: "Bed Size", value: "King Size Fitted" },
    { label: "Material", value: "100% Premium Cotton" },
    { label: "Design", value: "Modern Patterns & Coin Design" },
    { label: "Usage", value: "All Seasons - Lightweight" },
    { label: "Care", value: "Machine Washable" },
  ]

  const benefits = [
    {
      icon: Package,
      title: "Complete 3-Piece Set",
      description: "Everything you need in one coordinated set - quilt and matching pillow shams for perfect bedroom harmony.",
    },
    {
      icon: Sparkles,
      title: "Modern Designs",
      description: "Contemporary patterns including coin motifs and elegant designs that work with any bedroom decor.",
    },
    {
      icon: Zap,
      title: "Summer Ready",
      description: "Lightweight construction perfect for warm seasons while still providing comfortable coverage.",
    },
    {
      icon: Check,
      title: "Complete Bedroom Solution",
      description: "No need to mix and match - this coordinated set provides a polished, designer look.",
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
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Best Value Combo</Badge>
              <h1 className="font-outfit font-bold text-4xl md:text-5xl mb-6 text-white text-balance">
                King Size Bedspread Quilt Combo Set
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Transform your bedroom with our luxurious 3-piece King Size Bedspread Combo Set. Features 1 premium quilt + 2 matching pillow shams in modern designs perfect for all seasons.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">3-Piece Complete Set</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">100% Premium Cotton Quality</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">Modern Coin Pattern Design</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">Perfect for King Beds</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" />
                  <span className="text-white">Lightweight & Breathable</span>
                </div>
              </div>

              <Button
                onClick={handleGetQuote}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                Order Your Set Now
              </Button>
            </div>

            <div className="relative">
              <img
                src="/bedspread-quilt-combo-king.jpg"
                alt="King Size Bedspread Quilt Combo Set"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Set Specifications */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-3xl mb-12 text-center text-primary">Set Specifications</h2>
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
          <h2 className="font-outfit font-bold text-3xl mb-12 text-center text-primary">Why Choose This Combo Set</h2>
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

      {/* What's Included */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-outfit font-bold text-3xl mb-12 text-center text-primary">What's Included in Your Set</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold">1</div>
                <h3 className="font-semibold text-primary text-lg">Premium King Size Quilt</h3>
              </div>
              <p className="text-muted-foreground">
                Our signature lightweight quilt features modern coin pattern design. Perfect as a top decorative covering and light warmth layer for all seasons.
              </p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold">2</div>
                <h3 className="font-semibold text-primary text-lg">Matching Pillow Shams</h3>
              </div>
              <p className="text-muted-foreground">
                Two coordinated pillow shams featuring the same modern design. They add the perfect finishing touch and complete the cohesive bedroom look.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-outfit font-bold text-3xl mb-8 text-primary text-center">Product Details & Benefits</h2>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div className="bg-background p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-primary mb-3 text-lg">Premium Material Quality</h3>
              <p>
                This combo set is crafted from 100% pure cotton, ensuring softness, breathability, and durability. The balanced weave construction provides the perfect balance between elegance and everyday wearability.
              </p>
            </div>

            <h3 className="font-semibold text-primary text-lg">Design & Aesthetics</h3>
            <p>
              The modern coin pattern design is contemporary yet timeless. The thoughtful design coordinates beautifully with various bedroom styles, from minimalist to traditional decor. Available in multiple color options to match your bedroom aesthetic.
            </p>

            <h3 className="font-semibold text-primary text-lg">Lightweight & Breathable</h3>
            <p>
              Designed as a summer and all-season covering, this quilt provides decorative appeal and light warmth without the heaviness of traditional comforters. Perfect for warm climates or those who prefer lighter bedding.
            </p>

            <h3 className="font-semibold text-primary text-lg">Versatile Usage</h3>
            <p>
              The 3-piece set works as a complete bedroom solution. Use the quilt as a decorative coverlet over your regular bedding, add it to your bed for extra layering, or use as a standalone lightweight blanket.
            </p>

            <h3 className="font-semibold text-primary text-lg">Easy Care & Maintenance</h3>
            <ul className="list-disc list-inside space-y-2 ml-2 bg-background p-4 rounded-lg">
              <li>Machine wash set in cold water to preserve colors</li>
              <li>Use mild detergent for best results</li>
              <li>Wash with similar colors to prevent dye transfer</li>
              <li>Tumble dry on low heat or air dry for longevity</li>
              <li>Iron on medium heat if desired for crisp appearance</li>
              <li>Keep away from direct sunlight to prevent fading</li>
            </ul>

            <h3 className="font-semibold text-primary text-lg">Perfect For</h3>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Updating your bedroom decor with a coordinated set</li>
              <li>Creating a guest bedroom that looks professionally designed</li>
              <li>Premium gifting for housewarming or special occasions</li>
              <li>Complementing existing bedding in any bedroom style</li>
              <li>Corporate hotels and hospitality establishments</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-white mb-6">Complete Your Bedroom Today</h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Our King Size Bedspread Combo Sets offer exceptional value. Perfect for personal use, gifting, or bulk corporate orders. Limited color options available.
          </p>
          <Button
            onClick={handleGetQuote}
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            Order Now - Get Special Pricing
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
