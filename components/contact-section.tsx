"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, MessageSquare, MessageCircle } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Hello! I'm interested in your premium fabric products.

Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company || "Not specified"}

Message: ${formData.message}

Please provide more information and a quote.`

    window.open(`https://wa.me/919788432660?text=${encodeURIComponent(whatsappMessage)}`, "_blank")
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["311D, Saminathan Nagar", "Pasupathibalayam Post, Karur", "Tamil Nadu - 639004, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 97884 32660, +91 97505 75270", "WhatsApp Business Available"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@weavorafabrics.com",
        "sales@weavorafabrics.com", "Quick Response Guaranteed"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "Sunday: Closed"],
    },
  ]

  const handleWhatsAppContact = () => {
    window.open(
      "https://wa.me/919788432660?text=Hello! I would like to know more about your premium fabric products and get a quote.",
      "_blank",
    )
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <MessageSquare className="h-4 w-4" />
            <span className="text-sm font-medium">Get In Touch</span>
          </div>
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-primary mb-6 text-balance">
            Ready to Order <span className="text-secondary">Premium Fabrics</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Contact our team of experts to discuss your fabric requirements. We're here to provide customized solutions for all your textile needs.
          </p>
        </div>

        <div className="mb-12">
          <Card className="border-0 shadow-lg bg-green-50">
            <CardContent className="p-8 text-center">
              <MessageCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h3 className="font-outfit font-bold text-2xl text-primary mb-4">Get Instant Response on WhatsApp</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                For fastest response and real-time communication, contact us directly on WhatsApp. Get quotes, product
                information, and support instantly.
              </p>
              <Button onClick={handleWhatsAppContact} size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle className="h-5 w-5 mr-2" />
                Chat on WhatsApp
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-0 shadow-lg bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2 text-primary">{info.title}</h3>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-muted-foreground text-sm">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Send Us a Message</CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll send your inquiry to WhatsApp for fastest response.
                </p>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="border-border focus:ring-secondary"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="border-border focus:ring-secondary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-primary mb-2">
                      Company Name
                    </label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="border-border focus:ring-secondary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your fabric requirements, product types needed, quantity, delivery location, and any specific questions..."
                      className="border-border focus:ring-secondary"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Send via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <Card className="border-0 shadow-lg overflow-hidden bg-white">
            <div className="h-64 bg-muted flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-lg text-primary mb-2">Visit Our Manufacturing Facility</h3>
                <p className="text-muted-foreground">311D, Saminathan Nagar, Pasupathibalayam Post, Karur</p>
                <p className="text-muted-foreground text-sm mt-2">Premium Fabric Manufacturing & Distribution Center</p>
                <p className="text-muted-foreground text-sm mt-1">GSTIN: 33AYTPR1244G1Z9</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
