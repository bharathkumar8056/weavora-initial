"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Shield, Sparkles, Droplet } from "lucide-react"

export default function TableclothsPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Tablecloths. Please provide details about sizes, patterns, and pricing.",
      "_blank",
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="pt-32 pb-20 bg-gradient-royal">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Dining Collection</Badge>
              <h1 className="font-outfit font-bold text-5xl md:text-6xl mb-6 text-white text-balance">
                Premium Tablecloths
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Elevate your dining experience with elegant and durable cotton tablecloths.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Available in various sizes and beautiful patterns for every occasion.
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
              <img src="/cotton-tablecloths-premium.jpg" alt="Premium Tablecloths" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Tablecloths?</h2>
            <p className="text-lg text-muted-foreground">Style, durability, and elegance for your dining table</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: "Elegant Designs", desc: "Beautiful patterns for any occasion" },
              { icon: Droplet, title: "Stain Resistant", desc: "Easy to clean and maintain" },
              { icon: Shield, title: "Durable", desc: "Premium quality reinforced stitching" },
              { icon: Check, title: "Premium Cotton", desc: "100% pure cotton excellence" },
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

      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-4xl text-primary mb-12 text-center">Product Specifications</h2>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Available Sizes</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {[
                    { name: "Small", size: "4-6 seater" },
                    { name: "Medium", size: "6-8 seater" },
                    { name: "Large", size: "8-10 seater" },
                    { name: "Custom", size: "As per requirement" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                      <p className="font-semibold text-primary">{item.name}</p>
                      <p className="text-muted-foreground text-sm">{item.size}</p>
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
                    "Stain-resistant treatment",
                    "Beautiful patterns",
                    "Multiple color options",
                    "Reinforced hem stitching",
                    "Easy to maintain",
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
              <CardTitle className="text-2xl">Premium Quality Benefits</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-3">Elegance & Style</h3>
                  <p className="text-muted-foreground">
                    Add sophistication to your dining area with our beautifully designed tablecloths. Perfect for everyday meals or special occasions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-3">Practical Durability</h3>
                  <p className="text-muted-foreground">
                    High-quality cotton with stain-resistant treatment ensures longevity and easy maintenance for years of use.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-outfit font-bold text-4xl text-primary mb-12 text-center">Product Gallery</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img src="/cotton-tablecloths-premium.jpg" alt="Tablecloths" className="w-full h-64 object-cover" />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Premium Range</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img src="/tablecloths-lifestyle.jpg" alt="Dining Table" className="w-full h-64 object-cover" />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Dining Elegance</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img
                src="/textile-quality-craftsmanship.jpg"
                alt="Quality Details"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Quality Details</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Care & Maintenance</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {[
                {
                  title: "Spill Treatment",
                  desc: "Blot spills immediately with a clean cloth. Rinse with cool water.",
                },
                { title: "Washing", desc: "Machine wash in cool to warm water. Use mild detergent." },
                { title: "Drying", desc: "Tumble dry on low or air dry. Iron if needed for crisp finish." },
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

      <section className="py-20 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Enhance Your Dining Experience</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Make every meal special with Weavora Fabrics' premium tablecloths.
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
