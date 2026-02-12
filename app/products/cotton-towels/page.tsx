"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Droplet, Zap, Wind } from "lucide-react"

export default function CottonTowelsPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Cotton Towels. Please provide details about weights, pricing, and availability. Also interested in terry towels.",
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
                Premium Cotton Towels
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Superior absorbency meets ultimate softness with our premium 100% cotton towels.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Available in 600gms, 650gms, and 730gms weights for your preference.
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
                src="/cotton-towels-premium-quality.jpg"
                alt="Premium Cotton Towels"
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
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Premium Towels?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Superior quality, exceptional absorbency, and lasting softness</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Droplet, title: "High Absorbency", desc: "Superior water absorption for maximum functionality" },
              { icon: Wind, title: "Quick Drying", desc: "Efficient moisture release and fast drying times" },
              { icon: Zap, title: "Soft & Plush", desc: "Ultra-soft touch that remains gentle on skin" },
              { icon: Check, title: "Durable", desc: "Built to last through countless washes" },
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
            {/* Weight Options Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Weight & Size Options</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-secondary text-secondary-foreground">600GSM</Badge>
                      <span className="font-semibold text-primary">Lightweight</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Quick-drying, easy to maintain. Perfect for everyday use.</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-secondary text-secondary-foreground">650GSM</Badge>
                      <span className="font-semibold text-primary">Balanced</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Balanced absorbency and durability. Most popular choice.</p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-secondary text-secondary-foreground">730GSM</Badge>
                      <span className="font-semibold text-primary">Premium Thick</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Maximum absorbency and plushness. Luxury feel.</p>
                  </div>
                  <div className="pt-4 border-t mt-4">
                    <p className="text-sm text-muted-foreground"><strong>Standard Size:</strong> 30 x 60 inches</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Material & Features Card */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Material & Features</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Material Composition</h3>
                    <p className="text-muted-foreground mb-4">
                      100% pure cotton construction with tightly woven fibers for superior durability and absorbency.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Available Variants</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                        <span className="text-muted-foreground">Standard Cotton Towels</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                        <span className="text-muted-foreground">Terry Towels (Available)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Understanding GSM */}
          <Card className="border-0 shadow-lg mb-8">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Understanding GSM (Grams Per Square Meter)</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-muted-foreground mb-6 leading-relaxed">
                GSM is a measure of fabric weight and density. Higher GSM indicates a thicker, heavier, and more absorbent towel. Our range of 600-730 GSM provides options for different preferences and applications.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 border rounded-lg">
                  <p className="font-semibold text-primary mb-2">600GSM - Light & Airy</p>
                  <p className="text-muted-foreground text-sm">Quick-drying, lightweight, easy care for daily use</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="font-semibold text-primary mb-2">650GSM - Perfect Balance</p>
                  <p className="text-muted-foreground text-sm">Most versatile option, ideal absorbency and weight</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="font-semibold text-primary mb-2">730GSM - Ultra Plush</p>
                  <p className="text-muted-foreground text-sm">Maximum absorption, premium thickness and luxury feel</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Premium Benefits */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Premium Quality Features</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-4">Performance</h3>
                  <ul className="space-y-3">
                    {[
                      "Superior absorbency capacity",
                      "Quick and efficient drying",
                      "Maintains softness after washing",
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
                  <h3 className="font-semibold text-primary mb-4">Durability & Care</h3>
                  <ul className="space-y-3">
                    {[
                      "Reinforced stitching throughout",
                      "Resistant to pilling",
                      "Machine washable",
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
                src="/cotton-towels-premium-quality.jpg"
                alt="Cotton Towels Collection"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Premium Collection</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/cotton-towels-lifestyle.jpg"
                alt="Towels in Bathroom"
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
                <CardTitle className="text-2xl">Care & Maintenance Instructions</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Before First Use</h3>
                    <p className="text-muted-foreground">
                      Wash towels in warm water before the first use to maximize absorbency and remove manufacturing residues.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Regular Washing</h3>
                    <p className="text-muted-foreground">
                      Machine wash in warm water with similar colors. Use mild detergent. For best results, avoid fabric softeners which can reduce absorbency. Wash with similar colors to prevent dye bleeding.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Drying</h3>
                    <p className="text-muted-foreground">
                      Tumble dry on medium heat or air dry. Remove promptly from the dryer. Can also be line-dried for extended longevity. Avoid extremely high heat.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">Maintenance Tips</h3>
                    <p className="text-muted-foreground">
                      Wash towels frequently to maintain absorbency. Avoid using chlorine bleach. Store in a cool, dry place. Regular washing improves softness over time.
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
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Luxury at Home Begins Here</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Transform your daily routine with Weavora Fabrics' premium cotton towels. Experience superior softness and absorbency.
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
