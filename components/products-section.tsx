"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package } from "lucide-react"
import Link from "next/link"

export function ProductsSection() {
  const products = [
    {
      id: 1,
      name: "Blanket King Size",
      slug: "blanket-king-size",
      description:
        "Premium King Size blankets (90x100) crafted from 100% cotton. Perfect for larger beds with superior warmth and comfort.",
      features: ["King Size 90x100", "100% Cotton", "Ultra Soft", "All Season"],
      image: "/blanket-king-size-premium.jpg",
      popular: true,
    },
    {
      id: 2,
      name: "Blanket Queen Size",
      slug: "blanket-queen-size",
      description:
        "Elegant Queen Size blankets (75x90) in premium 100% cotton. Ideal for everyday comfort and style.",
      features: ["Queen Size 75x90", "100% Cotton", "Comfortable Warmth", "Durable"],
      image: "/blanket-queen-size-premium.jpg",
      popular: true,
    },
    {
      id: 3,
      name: "Bedspread/Quilt Combo Set",
      slug: "bedspread-quilt-combo",
      description:
        "3-Piece King Size Bedspread Combo Set - Includes 1 Premium Quilt + 2 Pillow Shams. Modern designs perfect for all seasons.",
      features: ["3-Piece Set", "King Size", "Modern Designs", "All Season"],
      image: "/bedspread-quilt-combo-king.jpg",
      popular: true,
    },
    {
      id: 4,
      name: "Fleece Blankets",
      slug: "fleece-blankets",
      description:
        "Premium fleece blankets in Single (60x90) and Double (90x100) sizes. Ultra-soft, warm, and perfect for all seasons.",
      features: ["Ultra Soft", "Warm & Cozy", "Multiple Sizes", "Durable"],
      image: "/premium-fleece-blankets-stacked.jpg",
      popular: false,
    },
    {
      id: 5,
      name: "100% Cotton Bedsheets",
      slug: "cotton-bedsheets",
      description:
        "Premium 100% cotton bedsheets with Yarn 30's x 30s weave. Available in 200TC, 300TC, and 400TC thread counts for ultimate comfort.",
      features: ["100% Cotton", "30x30 Yarn", "Multiple TC Options", "Soft & Durable"],
      image: "/cotton-bedsheets-premium-quality.jpg",
      popular: false,
    },
    {
      id: 6,
      name: "Cotton Towels",
      slug: "cotton-towels",
      description:
        "Premium 100% cotton towels available in 600gms, 650gms, and 730gms weights. Size 30x60 with superior absorbency.",
      features: ["100% Cotton", "Various Weights", "High Absorbency", "Terry Available"],
      image: "/cotton-towels-premium-quality.jpg",
      popular: true,
    },
    {
      id: 7,
      name: "Pillow Covers",
      slug: "pillow-covers",
      description:
        "Soft and breathable 100% cotton pillow covers to complement your bedding. Available in multiple sizes and colors.",
      features: ["100% Cotton", "Soft Touch", "Multiple Sizes", "Easy Care"],
      image: "/pillow-covers-cotton-premium.jpg",
      popular: false,
    },
    {
      id: 8,
      name: "Curtains & Drapes",
      slug: "curtains-drapes",
      description:
        "Premium cotton curtains and drapes with elegant designs. Perfect for adding style and privacy to any room.",
      features: ["100% Cotton", "Elegant Designs", "Light Control", "Durable Stitching"],
      image: "/cotton-curtains-elegant-design.jpg",
      popular: false,
    },
    {
      id: 9,
      name: "Tablecloths",
      slug: "tablecloths",
      description:
        "Premium cotton tablecloths in various sizes and patterns. Durable, easy to clean, and adds elegance to your dining.",
      features: ["100% Cotton", "Stain Resistant", "Various Sizes", "Easy Maintenance"],
      image: "/cotton-tablecloths-premium.jpg",
      popular: false,
    },
    {
      id: 10,
      name: "Sofa Covers",
      slug: "sofa-covers",
      description:
        "Premium cotton sofa covers to protect and refresh your furniture. Available in custom sizes and colors.",
      features: ["100% Cotton", "Protective", "Easy to Wash", "Perfect Fit"],
      image: "/sofa-covers-cotton-premium.jpg",
      popular: false,
    },
    {
      id: 11,
      name: "Hotel & Hospital Bedsheets",
      slug: "hotel-hospital-bedsheets",
      description:
        "Premium institutional-grade bedsheets designed for hotels and hospitals. High thread count, superior durability, and easy maintenance for commercial use.",
      features: ["Institutional Grade", "High TC", "Easy Maintenance", "Durable"],
      image: "/hotel-hospital-bedsheets-premium.jpg",
      popular: true,
    },
    {
      id: 12,
      name: "Quilts / Comforters / Duvets",
      slug: "quilts-comforters-duvets",
      description:
        "Premium quilts, comforters, and duvets in various designs and sizes. Lightweight, breathable, and perfect for all-season comfort.",
      features: ["Multiple Designs", "All Season", "Breathable", "Premium Filling"],
      image: "/quilt-comforter-duvet-premium.jpg",
      popular: true,
    },
  ]

  const handleGetQuote = (productName: string) => {
    const message = `Hello! I would like to get a quote for ${productName}. Please provide details about pricing and availability.`
    window.open(`https://wa.me/919788432660?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-6">
            <Package className="h-4 w-4" />
            <span className="text-sm font-medium">Our Products</span>
          </div>
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-primary mb-6 text-balance">
            Premium <span className="text-secondary">Fabric Products</span> for Every Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Discover our comprehensive range of premium quality fabrics - from blankets and bedsheets to towels and curtains. 100% cotton excellence for comfort and durability.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-white"
            >
              <div className="relative">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.popular && (
                  <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">Popular</Badge>
                )}
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-3 text-primary group-hover:text-secondary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">{product.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((feature, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => handleGetQuote(product.name)}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    Get Quote
                  </Button>
                  <Link href={`/products/${product.slug}`} onClick={() => window.scrollTo(0, 0)}>
                    <Button variant="outline" size="sm">
                      Details
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-primary rounded-2xl p-8 md:p-12" style={{ backgroundColor: "oklch(0.15 0.05 240)" }}>
            <h3 className="font-outfit font-bold text-2xl md:text-3xl text-white mb-4">Looking for Combo Packs?</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              We offer attractive combo packs - like King Size Quilt Set with Pillow Shams (3-piece set) and more. Get premium quality fabrics at great values. Contact us for exclusive bundle offers.
            </p>
            <Button
              onClick={() => handleGetQuote("Combo Packs")}
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              Inquire About Combos
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
