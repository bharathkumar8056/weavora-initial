import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Award, Globe, Truck, Shield, Users } from "lucide-react"

export function WhyChooseUsSection() {
  const advantages = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Consistently high-quality fabrics with 100% pure cotton and perfect weave.",
      stats: "Highest Grade",
    },
    {
      icon: Globe,
      title: "Wide Product Range",
      description: "8+ product categories from blankets to sofa covers. Complete solutions for all fabric needs.",
      stats: "8+ Products",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Efficient manufacturing and logistics ensuring quick turnaround and on-time delivery.",
      stats: "Quick Turnaround",
    },
    {
      icon: Shield,
      title: "Premium Standards",
      description: "All products meet highest quality standards with perfect finishing.",
      stats: "Premium Grade",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Dedicated team providing product information, custom orders, and excellent service.",
      stats: "Expert Support",
    },
  ]

  const benefits = [
    "100% pure cotton with premium quality",
    "Consistent quality across all product batches",
    "Competitive pricing with flexible options",
    "Custom sizes and designs available",
    "Excellent customer service and support",
    "Fast turnaround times and reliable shipping",
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-6">
            <Award className="h-4 w-4" />
            <span className="text-sm font-medium">Why Choose Us</span>
          </div>
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-primary mb-6 text-balance">
            Your Trusted Partner in <span className="text-secondary">Premium Quality Fabrics</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            With a commitment to excellence and 100% pure cotton, Weavora Fabrics delivers unmatched quality and comfort in premium textiles.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {advantages.map((advantage, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <advantage.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2 text-primary">{advantage.title}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{advantage.description}</p>
                    <div className="text-secondary font-semibold text-sm">{advantage.stats}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="font-outfit font-bold text-2xl md:text-3xl text-primary mb-6">What Sets Us Apart</h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Partner With Us
              </Button>
            </div>
          </div>

          <div className="relative">
            <img
              src="/weavora-textile-craftsmanship.jpg"
              alt="Weavora Fabrics Premium Quality"
              className="w-full h-auto rounded-2xl shadow-lg"
            />

            {/* Testimonial overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
                  ⭐
                </div>
                <div>
                  <div className="font-semibold text-primary">Premium Customer</div>
                  <div className="text-sm text-muted-foreground">Weavora Fabrics Client</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground italic">
                "Exceptional quality, outstanding comfort, and incredible customer service. Weavora Fabrics delivers premium textiles that exceed expectations."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
