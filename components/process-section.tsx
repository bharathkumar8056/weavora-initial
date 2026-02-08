import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Leaf, Droplets, Package, Truck } from "lucide-react"

export function ProcessSection() {
  const processSteps = [
    {
      icon: Leaf,
      title: "Premium Cotton Selection",
      description:
        "We source the finest 100% pure cotton from certified suppliers, ensuring premium quality raw materials.",
      details: ["Premium sourcing", "Quality inspection", "Certified suppliers"],
    },
    {
      icon: Droplets,
      title: "Yarn Preparation",
      description: "Advanced processing of Yarn 30's x 30s creates balanced, durable, lightweight-to-medium weight fabric.",
      details: ["Yarn preparation", "Quality control", "Consistency check"],
    },
    {
      icon: Package,
      title: "Weaving & Finishing",
      description: "State-of-the-art weaving technology creates premium fabrics while maintaining perfect durability.",
      details: ["Precision weaving", "Finishing touches", "Quality assurance"],
    },
    {
      icon: Truck,
      title: "Testing & Packaging",
      description:
        "Rigorous quality testing and careful packaging ensure products reach customers in perfect condition.",
      details: ["Quality testing", "Careful packaging", "Timely delivery"],
    },
  ]

  return (
    <section id="process" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-6">
            <Leaf className="h-4 w-4" />
            <span className="text-sm font-medium">Our Process</span>
          </div>
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-primary mb-6 text-balance">
            From <span className="text-secondary">Cotton Selection</span> to Premium Fabrics
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Our meticulous weaving and processing methods ensure every fabric meets the highest quality standards for comfort and durability.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="/fabric-weaving-production-facility-quality.jpg"
              alt="Fabric Weaving Production Facility"
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h3 className="font-outfit font-bold text-2xl md:text-3xl text-primary mb-6">
              Advanced Weaving Technology
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Our state-of-the-art manufacturing facility utilizes cutting-edge technology to transform premium cotton into exquisite fabrics. Every step is carefully monitored to ensure consistent quality and optimal comfort characteristics.
              </p>
              <p>
                From cotton selection to final finishing, our Yarn 30's x 30s weave process creates balanced, durable fabrics while maintaining the natural softness and breathability that customers love.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-4 bg-card rounded-lg">
                <div className="text-2xl font-bold text-secondary mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Pure Cotton</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg">
                <div className="text-2xl font-bold text-secondary mb-1">30x30</div>
                <div className="text-sm text-muted-foreground">Yarn Count</div>
              </div>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <div className="text-sm font-semibold text-secondary mb-2">Step {index + 1}</div>
                  <h3 className="font-semibold text-lg mb-3 text-primary">{step.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{step.description}</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-secondary rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Arrow connector */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="h-6 w-6 text-secondary" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quality Certifications */}
        <div className="mt-16 text-center">
          <h3 className="font-outfit font-bold text-2xl text-primary mb-8">Quality Certifications</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-center">
              <img src="/iso-certification-logo-quality-management.jpg" alt="ISO Certification" className="h-16 mx-auto mb-2" />
              <div className="text-sm text-muted-foreground">ISO 9001:2015</div>
            </div>
            <div className="text-center">
              <img src="/organic-certification-logo-sustainable.jpg" alt="Organic Certification" className="h-16 mx-auto mb-2" />
              <div className="text-sm text-muted-foreground">Organic Certified</div>
            </div>
            <div className="text-center">
              <img src="/export-quality-certification-logo.jpg" alt="Export Quality" className="h-16 mx-auto mb-2" />
              <div className="text-sm text-muted-foreground">Export Quality</div>
            </div>
            <div className="text-center">
              <img src="/environmental-certification-logo-eco-friendly.jpg" alt="Environmental Certification" className="h-16 mx-auto mb-2" />
              <div className="text-sm text-muted-foreground">Eco-Friendly</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
