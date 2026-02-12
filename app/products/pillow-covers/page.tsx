"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Heart, Shield } from "lucide-react"

export default function PillowCoversPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Pillow Covers. Please provide details about sizes, colors, materials, and pricing.",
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
                Premium Pillow Covers
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Soft, breathable 100% cotton pillow covers to complement your bedding perfectly.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Available in multiple sizes and colors to match your bedroom decor.
              </p>
              <Button
                onClick={handleGetQuote}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8"
              >
                Get Quote Now
              </Button>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/pillow-covers-cotton-premium.jpg"
                alt="Premium Pillow Covers"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Premium Pillow Cover Benefits</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Comfort, style, and practicality combined</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Ultra Soft", desc: "Luxuriously soft cotton for comfort" },
              { icon: Zap, title: "Breathable", desc: "Excellent breathability for quality sleep" },
              { icon: Shield, title: "Durable", desc: "Long-lasting with quality stitching" },
              { icon: Check, title: "Easy Care", desc: "Machine washable and quick-drying" },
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

      {/* Specifications */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-4xl text-primary mb-12 text-center">Product Details</h2>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Available Sizes</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {[
                    { size: "Standard", dims: "20 x 26 inches" },
                    { size: "Queen", dims: "20 x 30 inches" },
                    { size: "King", dims: "20 x 36 inches" },
                    { size: "Euro", dims: "26 x 26 inches" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                      <p className="font-semibold text-primary">{item.size}</p>
                      <p className="text-muted-foreground text-sm">{item.dims}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Material & Features</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {[
                    "100% Pure Cotton",
                    "Yarn 30's x 30s weave",
                    "Soft and breathable",
                    "Multiple color options",
                    "Reinforced stitching",
                    "Easy care and maintenance",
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

          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Benefits & Applications</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-4">Premium Quality</h3>
                  <p className="text-muted-foreground mb-4">
                    Our pillow covers are made from premium 100% cotton that provides both softness and durability. They protect your pillows while adding style to your bedroom.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-4">Versatile Use</h3>
                  <p className="text-muted-foreground">
                    Perfect for complementing any bedding set, these covers are available in neutral and decorative colors to suit any bedroom aesthetic.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-4xl text-primary mb-12 text-center">Product Gallery</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img src="/pillow-covers-cotton-premium.jpg" alt="Pillow Covers" className="w-full h-64 object-cover" />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Premium Collection</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/pillow-covers-lifestyle.jpg"
                alt="Bedroom Styling"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Lifestyle Photo</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/textile-quality-craftsmanship.jpg"
                alt="Quality Details"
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
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Care Instructions</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {[
                { title: "Washing", desc: "Machine wash in cold water with similar colors. Use mild detergent. Wash inside out for extra protection." },
                {
                  title: "Drying",
                  desc: "Tumble dry on low heat or air dry. Remove promptly to prevent wrinkles.",
                },
                { title: "Storage", desc: "Store in a cool, dry place. Keep away from direct sunlight." },
              ].map((item, idx) => (
                <div key={idx}>
                  <h3 className="font-semibold text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Complete Your Bedding Set</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Add the finishing touch with Weavora Fabrics' premium pillow covers.
          </p>
          <Button
            onClick={handleGetQuote}
            size="lg"
            className="bg-white hover:bg-white/90 text-primary font-semibold px-8"
          >
            Request Quote
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
