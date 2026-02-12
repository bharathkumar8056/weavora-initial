"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/contact", label: "Contact" },
  ]

  const handleGetQuote = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to get a quote for your premium fabric products.",
      "_blank",
    )
  }

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false)
    // Small delay to allow navigation to complete before scrolling
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      style={{ backgroundColor: "oklch(0.15 0.05 240)" }}
    >
      {/* Top contact bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+91 97884 32660, +91 97505 75270</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>weavorafabrics@gmail.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Premium Fabric Manufacturer Since 2020</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3" onClick={() => handleNavClick("/")}>
            <div className="w-12 h-12 bg-secondary rounded-md flex items-center justify-center overflow-hidden">
              <Image
                src="/assets/weavora-logo.png"
                alt="Weavora Fabrics Logo"
                width={48}
                height={48}
                className="object-cover rounded-md"
              />
            </div>
            <div>
              <h1 className="font-outfit font-bold text-xl text-white">Weavora Fabrics</h1>
              <p className="text-xs text-white/80">Premium Quality Fabrics</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white hover:text-secondary transition-colors duration-200 font-medium"
                onClick={() => handleNavClick(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Button onClick={handleGetQuote} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Get Quote
            </Button>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className="md:hidden mt-4 pb-4 border-t border-white/20"
            style={{ backgroundColor: "oklch(0.15 0.05 240)" }}
          >
            <div className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-white hover:text-secondary transition-colors duration-200"
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                onClick={handleGetQuote}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-fit"
              >
                Get Quote
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
