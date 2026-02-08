import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AboutSection } from "@/components/about-section"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Award, Users, Globe, Factory, Shield, Calendar, MapPin } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const stats = [
    { icon: Calendar, label: "Years of Experience", value: "5+" },
    { icon: Globe, label: "Products Available", value: "10+" },
    { icon: Users, label: "Happy Customers", value: "500+" },
    { icon: Factory, label: "Manufacturing Capacity", value: "Premium Quality" },
  ]

  const certifications = [
    { name: "Quality Standard", description: "Premium Fabric Production" },
    { name: "GSTIN Registered", description: "33AYTPR1244G1Z9" },
    { name: "100% Cotton", description: "Pure Cotton Products" },
    { name: "Export Quality", description: "International Standards" },
  ]

  // const timeline = [
  //   { year: "2020", event: "Weavora Fabrics founded with vision for premium quality textiles" },
  //   { year: "2021", event: "Launched premium blankets and bedsheets line" },
  //   { year: "2022", event: "Expanded to towels, pillow covers, and curtains" },
  //   { year: "2023", event: "Added tablecloths and sofa covers to product portfolio" },
  //   { year: "2024", event: "Introduced King Size, Queen Size Blankets, and Premium Bedspread Combo Sets" },
  // ]

  return (
    <main className="min-h-screen">
      <Header />



      {/* Hero Section */}
      <section className="py-16 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-outfit font-bold text-4xl md:text-5xl text-white mb-6">About Weavora Fabrics</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto leading-relaxed">
            Crafting premium quality fabrics with 100% pure cotton. Committed to excellence, comfort, and customer satisfaction since 2020.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <stat.icon className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main About Content */}
      <AboutSection />

      {/* Company Timeline */}
      {/* <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-outfit font-bold text-3xl text-primary mb-4">Our Journey</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From humble beginnings to trusted premium fabric manufacturer - the Weavora Fabrics story of excellence and growth.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
                    {item.year.slice(-2)}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-primary mb-2">{item.year}</h3>
                  <p className="text-muted-foreground">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-outfit font-bold text-3xl text-primary mb-4">Certifications & Standards</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our commitment to quality is backed by international certifications and industry standards.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Award className="h-10 w-10 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold text-primary mb-2">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Pages Links */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-outfit font-bold text-3xl text-primary mb-4">Important Information</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Learn more about our policies, terms, and website structure.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg text-primary mb-3">Privacy Policy</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Learn how we protect and handle your personal information.
                </p>
                <Link href="/privacy-policy">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Policy
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg text-primary mb-3">Terms of Service</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Understand our terms and conditions for using our services.
                </p>
                <Link href="/terms-of-service">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Terms
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <MapPin className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg text-primary mb-3">Sitemap</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Navigate through all pages and sections of our website.
                </p>
                <Link href="/sitemap">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Sitemap
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
