"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Shield, Heart } from "lucide-react"
import Image from "next/image"

export default function FleeceBlanketsPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Fleece Blankets. Please provide details about pricing, sizes, and availability.",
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
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Premium Collection</Badge>
              <h1 className="font-outfit font-bold text-5xl md:text-6xl mb-6 text-white text-balance">
                Premium Fleece Blankets
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Experience ultimate comfort with our premium quality fleece blankets. Crafted for warmth, softness, and durability.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Available in Single (60x90) and Double (90x100) sizes for perfect bedroom comfort.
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
                  src="/premium-fleece-blankets-stacked.jpg"
                  alt="Premium Fleece Blankets"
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
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Fleece Blankets?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Exceptional quality, comfort, and durability in every piece</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Ultra Soft", desc: "Luxuriously soft fabric for ultimate comfort" },
              { icon: Zap, title: "Warm & Cozy", desc: "Provides perfect warmth for all seasons" },
              { icon: Shield, title: "Durable", desc: "Built to last with quality stitching" },
              { icon: Check, title: "Easy Care", desc: "Simple maintenance and quick drying" },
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
            {/* Sizes Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-6">
                <CardTitle className="text-2xl">Available Sizes</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Single Size</p>
                    <p className="text-muted-foreground">60 x 90 inches | Perfect for single beds</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Double Size</p>
                    <p className="text-muted-foreground">90 x 100 inches | Ideal for double beds</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-6">
                <CardTitle className="text-2xl">Premium Features</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {[
                    "Ultra-soft fleece fabric",
                    "Lightweight yet warm",
                    "Perfect for all seasons",
                    "Durable and long-lasting",
                    "Easy to wash and maintain",
                    "Hypoallergenic properties",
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

          {/* Material Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-6">
              <CardTitle className="text-2xl">Material & Construction</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-3">Fabric Quality</h3>
                  <p className="text-muted-foreground mb-4">
                    Our fleece blankets are crafted from premium-grade polyester fleece that offers superior softness and durability. The fabric is carefully selected for its ability to maintain warmth while remaining lightweight.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-3">Stitching & Durability</h3>
                  <p className="text-muted-foreground">
                    Each blanket features reinforced stitching along all edges to prevent fraying and ensure longevity. Our manufacturing process adheres to strict quality standards, guaranteeing durability through years of use.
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
                src="/premium-fleece-blankets-stacked.jpg"
                alt="Fleece Blankets Collection"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Premium Collection</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/fleece-blankets-lifestyle.jpg"
                alt="Fleece Blankets in Use"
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
                <p className="font-semibold text-primary">Quality Craftsmanship</p>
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
                <CardTitle className="text-2xl">Care Instructions</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Washing</h3>
                    <p className="text-muted-foreground">
                      Machine wash in cold water with similar colors. Use mild detergent and avoid bleach. Wash separately for the first few washes to prevent color bleeding.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Drying</h3>
                    <p className="text-muted-foreground">
                      Tumble dry on low heat or air dry for extended longevity. Remove from dryer promptly to prevent wrinkles. Avoid high heat to prevent damage to the fabric.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Storage</h3>
                    <p className="text-muted-foreground">
                      Store in a cool, dry place. Keep away from direct sunlight and moisture. For long-term storage, consider using breathable storage bags to protect from dust.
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
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Ready for Ultimate Comfort?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Invest in premium quality fleece blankets from Weavora Fabrics. Experience the difference that superior craftsmanship makes.
          </p>
          <Button
            onClick={handleGetQuote}
            size="lg"
            className="bg-white hover:bg-white/90 text-primary font-semibold px-8"
          >
            Request Your Quote Today
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
