"use client"

import { Phone, Mail, MapPin, Instagram, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/contact", label: "Contact" },
  ]

  const products = [
    { href: "/products/blanket-king-size", label: "King Size Blankets" },
    { href: "/products/blanket-queen-size", label: "Queen Size Blankets" },
    { href: "/products/bedspread-quilt-combo", label: "Bedspread Combo Sets" },
    { href: "/products/fleece-blankets", label: "Fleece Blankets" },
    { href: "/products/cotton-bedsheets", label: "Cotton Bedsheets" },
    { href: "/products/cotton-towels", label: "Cotton Towels" },
    { href: "/products/hotel-hospital-bedsheets", label: "Hotel & Hospital Bedsheets" },
    { href: "/products/quilts-comforters-duvets", label: "Quilts / Comforters / Duvets" },
  ]

  const handleNavClick = () => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  return (
    <footer className="bg-primary text-white" style={{ backgroundColor: "oklch(0.15 0.05 240)" }}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center overflow-hidden">
                <Image
                  src="/assets/weavora-logo.png"
                  alt="Weavora Fabrics Logo"
                  width={40}
                  height={40}
                  className="object-cover rounded-md"
                />
              </div>
              <div>
                <h3 className="font-outfit font-bold text-xl text-white">Weavora Fabrics</h3>
                <p className="text-xs text-white/80">Premium Quality Fabrics</p>
              </div>
            </div>
            <p className="text-white/80 mb-6 text-sm">
              Crafting premium quality fabrics with 100% pure cotton. Dedicated to excellence, comfort, and customer satisfaction.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-secondary transition-colors text-sm"
                    onClick={handleNavClick}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Our Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.href}>
                  <Link
                    href={product.href}
                    className="text-white/80 hover:text-secondary transition-colors text-sm"
                    onClick={handleNavClick}
                  >
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="text-white/80 text-sm">
                  <p>311D, Saminathan Nagar</p>
                  <p>Pasupathibalayam Post, Karur</p>
                  <p>Tamil Nadu - 639004, India</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary" />
                <span className="text-white/80 text-sm">+91 97884 32660, +91 97505 75270</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary" />
                <span className="text-white/80 text-sm">info@weavorafabrics.com
                <br/> sales@weavorafabrics.com
                </span>
              </div>
              <div className="text-white/80 text-sm">
                <p className="font-semibold">GSTIN: 33AYTPR1244G1Z9</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/60 text-sm">© 2026 Weavora Fabrics. All rights reserved.</div>
            <div className="flex items-center gap-6 text-white/60 text-sm">
              <Link href="/privacy-policy" className="hover:text-secondary transition-colors" onClick={handleNavClick}>
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="hover:text-secondary transition-colors"
                onClick={handleNavClick}
              >
                Terms of Service
              </Link>
              <Link href="/sitemap" className="hover:text-secondary transition-colors" onClick={handleNavClick}>
                Sitemap
              </Link>
            </div>
          </div>
          <div className="text-center mt-4 pt-4 border-t border-white/10">
            <p className="text-white/40 text-xs">
              Website developed by{" "}
              <a
                href="https://instagram.com/bkb_incorporation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:underline"
              >
                BKB Incorporation
              </a>
              {" "}in association with{" "}
              <a
                href="https://instagram.com/brandsparksm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:underline"
              >
                Brandspark
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
