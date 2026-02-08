"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Droplet, Lightbulb, Award } from "lucide-react"

export function QualityCraftsmanshipSection() {
  const qualities = [
    {
      icon: Award,
      title: "Premium Cotton Selection",
      description:
        "We source only the finest 100% pure cotton from certified suppliers, ensuring every thread meets our exacting standards for softness and durability.",
    },
    {
      icon: Zap,
      title: "Expert Craftsmanship",
      description:
        "Our skilled artisans combine traditional weaving techniques with modern manufacturing technology to create fabrics of unparalleled quality.",
    },
    {
      icon: Droplet,
      title: "Yarn 30x30 Precision",
      description:
        "Every fabric is woven with precision-engineered Yarn 30's x 30s, creating a balanced, lightweight-to-medium weight texture perfect for comfort.",
    },
    {
      icon: Lightbulb,
      title: "Innovation & Quality Control",
      description:
        "Rigorous testing and quality assurance at every stage ensures your fabrics exceed expectations for durability, color fastness, and finish.",
    },
  ]

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-secondary text-secondary-foreground">Our Commitment</Badge>
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-primary mb-6 text-balance">
            Premium Quality Through <span className="text-secondary">Expert Craftsmanship</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            At Weavora Fabrics, every product reflects our dedication to excellence. From cotton selection to final inspection, we maintain the highest standards in textile manufacturing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {qualities.map((quality, index) => {
            const Icon = quality.icon
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <Icon className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="font-semibold text-lg text-primary mb-3">{quality.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{quality.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="/textile-quality-craftsmanship.jpg"
            alt="Textile Quality and Craftsmanship"
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Additional Details */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="bg-secondary text-secondary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 font-bold text-xl">
              100%
            </div>
            <h3 className="font-semibold text-primary mb-2 text-lg">Pure Cotton</h3>
            <p className="text-muted-foreground text-sm">
              All our products are made from 100% premium cotton, ensuring natural breathability and comfort.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-secondary text-secondary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 font-bold text-xl">
              30x30
            </div>
            <h3 className="font-semibold text-primary mb-2 text-lg">Yarn Count</h3>
            <p className="text-muted-foreground text-sm">
              Precision woven with 30's x 30s yarn for balanced, durable, and comfortable fabric construction.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-secondary text-secondary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 font-bold text-xl">
              10+
            </div>
            <h3 className="font-semibold text-primary mb-2 text-lg">Product Range</h3>
            <p className="text-muted-foreground text-sm">
              From blankets to curtains, our diverse product line caters to every home textile need.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
