import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Home, Info, Package, Phone, FileText } from "lucide-react"

export default function SitemapPage() {
  const siteStructure = [
    {
      title: "Main Pages",
      icon: Home,
      pages: [
        { name: "Home", url: "/", description: "Main landing page with company overview" },
        { name: "About Us", url: "/about", description: "Company information, history, and certifications" },
        { name: "Products", url: "/products", description: "Overview of all cocopeat products" },
        { name: "Contact", url: "/contact", description: "Contact information and inquiry form" },
      ],
    },
    {
      title: "Product Pages",
      icon: Package,
      pages: [
        {
          name: "Cocopeat Blocks",
          url: "/products/cocopeat-blocks",
          description: "Premium compressed cocopeat blocks",
        },
        {
          name: "Cocopeat Briquettes",
          url: "/products/cocopeat-briquettes",
          description: "Compact cocopeat briquettes",
        },
        { name: "Cocopeat Discs", url: "/products/cocopeat-discs", description: "Convenient disc format cocopeat" },
        {
          name: "Husk Chip Blocks",
          url: "/products/husk-chip-blocks",
          description: "Professional grade husk chip blocks",
        },
      ],
    },
    {
      title: "Legal & Information",
      icon: FileText,
      pages: [
        { name: "Privacy Policy", url: "/privacy-policy", description: "How we handle your personal information" },
        { name: "Terms of Service", url: "/terms-of-service", description: "Terms and conditions for our services" },
        { name: "Sitemap", url: "/sitemap", description: "Complete website structure and navigation" },
      ],
    },
  ]

  return (
    <main className="min-h-screen">
      <Header />

      {/* Breadcrumb */}
      <div className="pt-32 pb-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/about">About</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Sitemap</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-outfit font-bold text-4xl text-primary mb-4">Website Sitemap</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Navigate through all pages and sections of the Square Knot website. Find exactly what you're looking for
              with our complete site structure.
            </p>
          </div>

          <div className="space-y-12">
            {siteStructure.map((section, index) => (
              <div key={index}>
                <div className="flex items-center gap-3 mb-6">
                  <section.icon className="h-6 w-6 text-secondary" />
                  <h2 className="font-outfit font-bold text-2xl text-primary">{section.title}</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {section.pages.map((page, pageIndex) => (
                    <Card key={pageIndex} className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6">
                        <Link href={page.url} className="block">
                          <h3 className="font-semibold text-lg text-primary mb-2 hover:text-secondary transition-colors">
                            {page.name}
                          </h3>
                          <p className="text-muted-foreground text-sm mb-3">{page.description}</p>
                          <p className="text-secondary text-sm font-medium">{page.url}</p>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="mt-16 bg-gray-50 rounded-2xl p-8">
            <h2 className="font-outfit font-bold text-2xl text-primary mb-6 text-center">Quick Actions</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Package className="h-10 w-10 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold text-primary mb-2">Browse Products</h3>
                  <Link href="/products">
                    <span className="text-secondary hover:underline">View All Products →</span>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Phone className="h-10 w-10 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold text-primary mb-2">Get Quote</h3>
                  <a
                    href="https://wa.me/918870848748?text=Hello! I would like to get a quote for your cocopeat products."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary hover:underline"
                  >
                    WhatsApp Us →
                  </a>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Info className="h-10 w-10 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold text-primary mb-2">Learn More</h3>
                  <Link href="/about">
                    <span className="text-secondary hover:underline">About Square Knot →</span>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
