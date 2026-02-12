"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Shield, Heart } from "lucide-react"

export default function QuiltsComfortersDuvetsPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Quilts, Comforters, and Duvets. Please provide details about designs, sizes, and pricing.",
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
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Luxury Collection</Badge>
              <h1 className="font-outfit font-bold text-5xl md:text-6xl mb-6 text-white text-balance">
                Premium Quilts, Comforters & Duvets
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Experience luxury comfort with our premium quilts, comforters, and duvets. Elegant designs with exceptional warmth and breathability.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Perfect for all seasons with modern patterns and premium cotton construction.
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
                  src="/assets/quilts.jpeg"
                  alt="Premium Quilts and Comforters"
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
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Quilts & Comforters?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Premium comfort and style for every bedroom</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Luxury Design", desc: "Modern patterns and elegant aesthetics" },
              { icon: Zap, title: "All Season", desc: "Breathable yet warm for year-round comfort" },
              { icon: Shield, title: "Premium Filling", desc: "High-quality batting for superior warmth" },
              { icon: Check, title: "Easy Care", desc: "Durable and simple to maintain" },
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
            {/* Sizes & Types Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Available Options</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <p className="font-semibold text-primary mb-2">Quilts</p>
                    <p className="text-muted-foreground text-sm">Decorative top covers with premium quilting patterns</p>
                  </div>
                  <div>
                    <p className="font-semibold text-primary mb-2">Comforters</p>
                    <p className="text-muted-foreground text-sm">Thick, insulated bedding for maximum warmth</p>
                  </div>
                  <div>
                    <p className="font-semibold text-primary mb-2">Duvets</p>
                    <p className="text-muted-foreground text-sm">Reversible covers for easy styling and cleaning</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Sizes Available</p>
                    <p className="text-muted-foreground text-sm">Single, Double, Queen, and King sizes</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Premium Features Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Premium Features</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {[
                    "100% cotton exterior fabric",
                    "Premium polyester filling",
                    "Modern design patterns",
                    "All-season breathability",
                    "Reinforced stitching",
                    "Color-fast dyes",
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

          {/* Material & Design Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Material & Design Details</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-3">Fabric Quality</h3>
                  <p className="text-muted-foreground mb-4">
                    Our quilts and comforters feature premium 100% cotton exteriors with high thread count for exceptional softness. The fabric is carefully selected for its durability and aesthetic appeal, ensuring long-lasting beauty and comfort.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-3">Design & Patterns</h3>
                  <p className="text-muted-foreground">
                    Modern designs with elegant patterns and color combinations. Each piece is thoughtfully designed to complement contemporary bedroom aesthetics while maintaining timeless appeal. Available in various color palettes to match any decor.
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
                src="/quilt-comforter-duvet-premium.jpg"
                alt="Quilts and Comforters Collection"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Premium Collection</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/quilt-comforter-duvet-lifestyle.jpg"
                alt="Quilts in Bedroom"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Lifestyle Photo</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/bedspread-quilt-combo-king.jpg"
                alt="Quilt Styling"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Combo Sets</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Season Guide */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-4xl text-primary mb-12 text-center">Choosing Your Perfect Quilt</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle>Summer Season</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-muted-foreground">
                <p className="mb-4">
                  Lightweight quilts provide breathable comfort during warm months. Choose designs with minimal filling for optimal air circulation and cool sleep.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Lightweight filling</li>
                  <li>• Breathable cotton fabric</li>
                  <li>• Light color options</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle>Winter Season</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-muted-foreground">
                <p className="mb-4">
                  Premium-filled comforters provide exceptional warmth without excessive weight. Perfect for cozy nights during cold weather.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Heavy premium filling</li>
                  <li>• Superior insulation</li>
                  <li>• Rich color options</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle>All Season</CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-muted-foreground">
                <p className="mb-4">
                  Versatile quilts that work year-round with balanced filling. Ideal for controlled climate environments and changing seasons.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Moderate filling</li>
                  <li>• Breathable design</li>
                  <li>• Versatile styling</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Care Instructions */}
      <section className="py-20 bg-background">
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
                      Machine wash in warm water on gentle cycle with mild detergent. Use a large capacity machine to ensure thorough cleaning. Avoid bleach and fabric softeners to maintain quality.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Drying</h3>
                    <p className="text-muted-foreground">
                      Tumble dry on low to medium heat with dryer balls to help distribute filling evenly. Remove promptly to prevent wrinkles. Ensure complete drying before storage.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Storage</h3>
                    <p className="text-muted-foreground">
                      Store in a cool, dry place away from direct sunlight. Use breathable storage bags to prevent moisture. Allow air circulation to maintain freshness.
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
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Elevate Your Bedroom Comfort</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Invest in premium quilts, comforters, and duvets from Weavora Fabrics. Transform your bedroom into a luxury retreat with exceptional comfort and style.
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
