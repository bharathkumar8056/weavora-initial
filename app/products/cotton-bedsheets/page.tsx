"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Leaf, Sparkles, Wind } from "lucide-react"

export default function CottonBedsheetsPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Cotton Bedsheets. Please provide details about TC options, pricing, and availability.",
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
                100% Cotton Bedsheets
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Experience pure luxury with our premium 100% cotton bedsheets, crafted with precision weaving.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Available in 200TC, 300TC, and 400TC options for your perfect comfort level.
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
                src="/cotton-bedsheets-premium-quality.jpg"
                alt="Premium Cotton Bedsheets"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Cotton Bedsheets?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Premium quality, ultimate comfort, and lasting durability</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Leaf, title: "100% Pure Cotton", desc: "Premium quality material for ultimate comfort" },
              { icon: Sparkles, title: "Soft & Smooth", desc: "Superior fabric feel against your skin" },
              { icon: Wind, title: "Breathable", desc: "Perfect temperature regulation all year" },
              { icon: Check, title: "Durable", desc: "Long-lasting with superior stitching" },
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
            {/* Material Details Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Material & Weave</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Pure Cotton</p>
                    <p className="text-muted-foreground">100% premium quality cotton for maximum comfort and breathability</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Yarn 30's x 30s Weave</p>
                    <p className="text-muted-foreground">
                      Balanced, lightweight-to-medium weight fabric with superior durability and exceptional feel
                    </p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-primary mb-2">Superior Quality</p>
                    <p className="text-muted-foreground">Carefully woven with precision for consistent quality and performance</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Thread Count Options Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Thread Count Options</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className="bg-secondary text-secondary-foreground">200TC</Badge>
                      <span className="font-semibold text-primary">Lightweight</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Breathable, everyday comfort, easy care. Perfect for warm seasons.</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className="bg-secondary text-secondary-foreground">300TC</Badge>
                      <span className="font-semibold text-primary">Balanced</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Perfect balance of durability and comfort. Ideal all-season choice.</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className="bg-secondary text-secondary-foreground">400TC</Badge>
                      <span className="font-semibold text-primary">Premium</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Luxury feel, maximum softness, superior durability. Finest option.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Comprehensive Information */}
          <Card className="border-0 shadow-lg mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Understanding Thread Count (TC)</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Thread count refers to the number of threads woven into one square inch of fabric. Higher thread count generally means softer, more durable fabric. Our premium Yarn 30's x 30s weave ensures consistent quality across all TC options.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 border rounded-lg">
                  <p className="font-semibold text-primary mb-2">200TC - Best Value</p>
                  <p className="text-muted-foreground text-sm">Excellent for daily use, lightweight and easy to maintain</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="font-semibold text-primary mb-2">300TC - Best Choice</p>
                  <p className="text-muted-foreground text-sm">Most popular, balanced comfort and durability</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="font-semibold text-primary mb-2">400TC - Ultimate Luxury</p>
                  <p className="text-muted-foreground text-sm">Premium feel, maximum softness and longevity</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Premium Benefits</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-4">Quality Assurance</h3>
                  <ul className="space-y-3">
                    {[
                      "Hypoallergenic properties",
                      "Breathable and moisture-wicking",
                      "Reinforced stitching",
                      "Color-fast dyes",
                    ].map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-4">Care & Durability</h3>
                  <ul className="space-y-3">
                    {[
                      "Machine washable",
                      "Maintains softness after washing",
                      "Resistant to pilling",
                      "Long-lasting quality",
                    ].map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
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
                src="/cotton-bedsheets-premium-quality.jpg"
                alt="Cotton Bedsheets"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Premium Collection</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/cotton-bedsheets-lifestyle.jpg"
                alt="Bedsheets in Bedroom"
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
                    <h3 className="font-semibold text-primary mb-3">Before First Use</h3>
                    <p className="text-muted-foreground">
                      Wash in cold water before the first use to remove any manufacturing residues and enhance softness.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Washing</h3>
                    <p className="text-muted-foreground">
                      Machine wash in cold water with similar colors. Use mild, quality detergent. Avoid bleach and fabric softeners. For best results, wash separately for the first few times.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Drying</h3>
                    <p className="text-muted-foreground">
                      Tumble dry on low heat or air dry for extended longevity. Remove promptly to prevent wrinkles. High heat can damage the fabric.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Maintenance Tips</h3>
                    <p className="text-muted-foreground">
                      Maintain softness by avoiding excessive heat. Store in a cool, dry place. Regular washing improves softness over time.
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
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Experience Premium Comfort</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Elevate your sleep experience with Weavora Fabrics' premium 100% cotton bedsheets. Feel the difference quality makes.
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
