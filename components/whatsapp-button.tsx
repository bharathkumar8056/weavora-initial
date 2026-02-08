"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/919788432660?text=Hello! I'm interested in your premium fabric products from Weavora Fabrics.", "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
      size="icon"
      title="Contact us on WhatsApp"
      aria-label="WhatsApp Button"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  )
}

export default WhatsAppButton
