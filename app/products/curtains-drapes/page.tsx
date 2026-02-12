"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Eye, Sun, Droplet } from "lucide-react"

export default function CurtainsDrapesPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Curtains and Drapes. Please provide details about sizes, designs, fabrics, and pricing.",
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
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Premium Collection</Badge>
              <h1 className="font-outfit font-bold text-5xl md:text-6xl mb-6 text-white text-balance">
                Premium Curtains & Drapes
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Transform your space with elegant cotton curtains and drapes that enhance any interior.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Premium cotton fabrics with contemporary designs for modern living.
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
              <img src="/cotton-curtains-elegant-design.jpg" alt="Premium Curtains" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Curtains?</h2>
            <p className="text-lg text-muted-foreground">Style, functionality, and premium quality</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Eye, title: "Elegant Design", desc: "Contemporary patterns for modern spaces" },
              { icon: Sun, title: "Light Control", desc: "Manage natural light effectively" },
              { icon: Droplet, title: "Easy Care", desc: "Machine washable and durable" },
              { icon: Check, title: "Premium Quality", desc: "100% cotton with superior stitching" },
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
                <CardTitle className="text-2xl">Features & Materials</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {[
                    "100% Pure Cotton",
                    "Contemporary designs & patterns",
                    "Available in multiple colors",
                    "Elegant draping quality",
                    "Reinforced stitching",
                    "Light to moderate weight",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Customization Options</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-primary mb-2">Size Options</h3>
                    <p className="text-muted-foreground">Available in custom sizes tailored to your windows</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-2">Design Varieties</h3>
                    <p className="text-muted-foreground">
                      Modern patterns, solid colors, and elegant designs to match your interior
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Design & Functionality</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-primary mb-3">Aesthetic Appeal</h3>
                  <p className="text-muted-foreground">
                    Our curtains feature elegant designs that elevate any room's appearance while maintaining functionality.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-3">Practical Benefits</h3>
                  <p className="text-muted-foreground">
                    Control natural light, enhance privacy, and regulate room temperature with our premium cotton drapes.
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
              <img src="/cotton-curtains-elegant-design.jpg" alt="Curtains" className="w-full h-64 object-cover" />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Elegant Designs</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img src="/curtains-drapes-lifestyle.jpg" alt="Room Styling" className="w-full h-64 object-cover" />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Interior Styling</p>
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

      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
              <CardTitle className="text-2xl">Care Instructions</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {[
                { title: "Washing", desc: "Gentle machine wash or hand wash in cool water. Wash separately." },
                { title: "Drying", desc: "Air dry or low heat tumble dry. Hang while damp for best draping." },
                { title: "Maintenance", desc: "Occasional dusting and gentle vacuuming maintains appearance." },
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
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Elevate Your Interior Design</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Add elegance and functionality with Weavora Fabrics' premium curtains and drapes.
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
