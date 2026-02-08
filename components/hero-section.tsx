"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Globe, Award } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for your premium fabric products.",
      "_blank",
    )
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-royal"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-full mb-6">
              <Leaf className="h-4 w-4" />
              <span className="text-sm font-medium">100% Cotton & Premium Quality</span>
            </div>

            <h1 className="font-outfit font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-balance leading-tight text-white">
              Premium <span className="text-secondary">Quality Fabrics</span>
            </h1>

            <p className="text-xl mb-8 text-pretty max-w-2xl text-white/90">
              Crafting premium quality blankets, bedsheets, towels, and more. Trusted for superior comfort, durability, and style with 100% cotton excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/products">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground group">
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                onClick={handleGetQuote}
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
              >
                Get Quote
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl font-bold mb-1 text-secondary">8+</div>
                <div className="text-sm text-white/80">Product Types</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1 text-secondary">500+</div>
                <div className="text-sm text-white/80">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1 text-secondary">100%</div>
                <div className="text-sm text-white/80">Cotton Products</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-20 animate-float">
              <img
                src="/premium-blankets-folded-stack-comfortable.jpg"
                alt="Premium Blankets and Fabrics"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>

            <div className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground p-3 rounded-xl shadow-lg animate-pulse z-30">
              <Globe className="h-6 w-6 mb-1" />
              <div className="text-xs font-semibold">Quality Assured</div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white text-primary p-3 rounded-xl shadow-lg z-30">
              <Award className="h-6 w-6 mb-1" />
              <div className="text-xs font-semibold">Premium Grade</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
