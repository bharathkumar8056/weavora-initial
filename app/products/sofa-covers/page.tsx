"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Shield, Zap, Heart } from "lucide-react"

export default function SofaCoversPage() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for Sofa Covers. Please provide details about sizes, colors, and pricing.",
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
              <Badge className="mb-4 bg-secondary text-secondary-foreground">Furniture Protection</Badge>
              <h1 className="font-outfit font-bold text-5xl md:text-6xl mb-6 text-white text-balance">
                Premium Sofa Covers
              </h1>
              <p className="text-xl text-white/90 mb-4 leading-relaxed">
                Protect and beautify your furniture with our premium quality sofa covers.
              </p>
              <p className="text-lg text-white/80 mb-8">
                Durable cotton covers available in multiple sizes and colors.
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
              <img src="/cotton-sofa-covers-premium.jpg" alt="Premium Sofa Covers" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-outfit font-bold text-4xl text-primary mb-4">Why Choose Our Sofa Covers?</h2>
            <p className="text-lg text-muted-foreground">Protection, style, and comfort combined</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Full Protection", desc: "Guard against stains, dust, and wear" },
              { icon: Zap, title: "Easy Installation", desc: "Simple to put on and take off" },
              { icon: Heart, title: "Stylish", desc: "Enhance your living room appearance" },
              { icon: Check, title: "Premium Quality", desc: "Durable 100% cotton construction" },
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
                <CardTitle className="text-2xl">Size Options</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {[
                    { type: "2-Seater", desc: "Compact sofas and loveseats" },
                    { type: "3-Seater", desc: "Standard sofas" },
                    { type: "4-Seater", desc: "Large sectional sofas" },
                    { type: "Customized", desc: "As per your specifications" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 bg-background rounded-lg border-l-4 border-secondary">
                      <p className="font-semibold text-primary">{item.type}</p>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-4">
                <CardTitle className="text-2xl">Premium Features</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {[
                    "100% Pure Cotton fabric",
                    "Elastic borders for secure fit",
                    "Multiple color choices",
                    "Durable and washable",
                    "Reinforced stitching",
                    "Non-slip bottom",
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
                  <h3 className="font-semibold text-primary mb-3">Furniture Protection</h3>
                  <p className="text-muted-foreground">
                    Keep your sofa clean and protected from stains, spills, dust, and everyday wear. Extend furniture lifespan significantly.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-3">Aesthetic Enhancement</h3>
                  <p className="text-muted-foreground">
                    Refresh your living room decor instantly with stylish covers available in various colors and patterns.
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
              <img src="/cotton-sofa-covers-premium.jpg" alt="Sofa Covers" className="w-full h-64 object-cover" />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Premium Collection</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img src="/sofa-covers-lifestyle.jpg" alt="Living Room" className="w-full h-64 object-cover" />
              <div className="p-4 bg-card">
                <p className="font-semibold text-primary">Living Room Style</p>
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
              <CardTitle className="text-2xl">Installation & Care</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {[
                {
                  title: "Easy Installation",
                  desc: "Simply place cover over sofa. Elastic borders ensure secure and snug fit.",
                },
                { title: "Washing", desc: "Machine wash in cold water. Dry on low heat or air dry." },
                {
                  title: "Maintenance",
                  desc: "Regular vacuuming and occasional washing keeps covers fresh and clean.",
                },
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
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">Protect Your Investment</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Keep your furniture looking new with Weavora Fabrics' premium sofa covers.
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
