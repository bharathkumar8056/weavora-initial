import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Shield, Globe, Users, Zap, Heart, Award, Target } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Leaf,
      title: "Premium Cotton",
      description: "100% pure cotton fabrics, soft to touch, breathable, and perfect for all seasons.",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous quality control and testing ensuring consistent, premium-grade textile products.",
    },
    {
      icon: Globe,
      title: "Wide Range",
      description: "8+ product categories: blankets, bedsheets, towels, pillow covers, curtains, and more.",
    },
    {
      icon: Users,
      title: "Expert Craftsmanship",
      description: "Skilled artisans dedicated to delivering excellence in every piece of fabric.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-6">
            <Leaf className="h-4 w-4" />
            <span className="text-sm font-medium">About Weavora Fabrics</span>
          </div>
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-primary mb-6 text-balance">
            Crafting <span className="text-secondary">Premium Quality Fabrics</span> with Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Weavora Fabrics is dedicated to creating premium quality textiles with 100% pure cotton. From blankets to bedsheets and towels, we deliver exceptional comfort and durability. Our commitment to quality and craftsmanship sets us apart in the industry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-3 text-primary">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="/weavora-textile-craftsmanship.jpg"
              alt="Weavora Fabrics Manufacturing Facility"
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h3 className="font-outfit font-bold text-2xl md:text-3xl text-primary mb-6">Our Story & Mission</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded with a vision to create premium quality textiles, Weavora Fabrics has grown from a dedicated manufacturer to a trusted name in fabric excellence. Our journey began with a simple belief: quality and comfort should never be compromised.
              </p>
              <p>
                Located in Karur, we craft premium cotton fabrics with cutting-edge weaving technology and traditional craftsmanship. Our state-of-the-art manufacturing facilities ensure consistent quality while maintaining our commitment to customer satisfaction.
              </p>
              <p>
                Today, we serve households, businesses, and retailers across India, delivering premium blankets, bedsheets, towels, and more. Each product reflects our dedication to excellence and comfort.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mb-16">
          <h3 className="font-outfit font-bold text-3xl text-primary mb-12 text-center">Why Choose Weavora Fabrics?</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-6">
                <CardTitle className="flex items-center justify-center gap-3 text-center">
                  <Award className="h-6 w-6 text-secondary flex-shrink-0" />
                  <span>Quality Excellence</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4 text-muted-foreground">
                <p>
                  We source only the finest 100% pure cotton materials and employ rigorous quality control standards. Every product undergoes multiple quality checks before reaching our customers.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Premium cotton sourcing</li>
                  <li>• Multi-stage quality testing</li>
                  <li>• Industry standard compliance</li>
                  <li>• Durability guarantees</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-6">
                <CardTitle className="flex items-center justify-center gap-3 text-center">
                  <Zap className="h-6 w-6 text-secondary flex-shrink-0" />
                  <span>Advanced Manufacturing</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4 text-muted-foreground">
                <p>
                  We combine state-of-the-art technology with traditional weaving expertise. Our modern facilities enable us to create diverse product ranges while maintaining superior quality standards.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Modern weaving technology</li>
                  <li>• Skilled craftsmen workforce</li>
                  <li>• Efficient production methods</li>
                  <li>• Quick turnaround times</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
               <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-6">
                <CardTitle className="flex items-center justify-center gap-3 text-center">
                  <Heart className="h-6 w-6 text-secondary flex-shrink-0" />
                  <span>Customer Focus</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4 text-muted-foreground">
                <p>
                  Customer satisfaction is at the heart of everything we do. We listen to feedback, understand unique needs, and customize solutions accordingly.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Personalized customer service</li>
                  <li>• Custom sizing available</li>
                  <li>• Responsive support team</li>
                  <li>• Competitive pricing</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b py-6">
                <CardTitle className="flex items-center justify-center gap-3 text-center">
                  <Target className="h-6 w-6 text-secondary flex-shrink-0" />
                  <span>Sustainability Commitment</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4 text-muted-foreground">
                <p>
                  We're committed to sustainable and ethical manufacturing practices. Our focus on natural cotton and responsible production helps support environmental conservation.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Natural 100% cotton</li>
                  <li>• Eco-friendly practices</li>
                  <li>• Sustainable sourcing</li>
                  <li>• Responsible manufacturing</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Product Range Section */}
        <div className="bg-primary/5 rounded-2xl p-8 md:p-12">
          <h3 className="font-outfit font-bold text-2xl text-primary mb-6">Our Comprehensive Product Range</h3>
          <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
            <div>
              <h4 className="font-semibold text-primary mb-3">Premium Bedding</h4>
              <ul className="space-y-2 text-sm">
                <li>✓ King Size & Queen Size Blankets</li>
                <li>✓ 100% Cotton Bedsheets (200TC, 300TC, 400TC)</li>
                <li>✓ Pillow Covers in multiple sizes</li>
                <li>✓ Bedspread & Quilt Combo Sets</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-3">Home & Living</h4>
              <ul className="space-y-2 text-sm">
                <li>✓ Premium Cotton Towels (600-730 GSM)</li>
                <li>✓ Elegant Curtains & Drapes</li>
                <li>✓ Premium Tablecloths</li>
                <li>✓ Quality Sofa Covers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
