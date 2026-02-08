import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-outfit font-bold text-4xl md:text-5xl text-white mb-6">Terms of Service</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto">
            Please read these terms carefully before using Weavora Fabrics website and services.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">1. Agreement to Terms</h2>
              <p>
                By accessing and using the Weavora Fabrics website, you agree to be bound by these Terms of Service. If you do not agree to abide by the above, please do not use this service.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on our website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">3. Disclaimer</h2>
              <p>
                The materials on Weavora Fabrics website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">4. Limitations</h2>
              <p>
                In no event shall Weavora Fabrics or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website, even if we or our authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">5. Accuracy of Materials</h2>
              <p>
                The materials appearing on our website could include technical, typographical, or photographic errors. We do not warrant that any of the materials on our website are accurate, complete, or current. We may make changes to the materials contained on our website at any time without notice.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">6. Links</h2>
              <p>
                We have not reviewed all of the sites linked to our website and are not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by us of the site. Use of any such linked website is at the user's own risk.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">7. Products and Services</h2>
              <p>
                Weavora Fabrics specializes in premium quality textiles including blankets, bedsheets, towels, pillow covers, curtains, and more. All products are subject to availability and quality standards. We maintain strict quality control throughout our manufacturing process.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">8. Orders and Pricing</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>All prices are subject to change without notice</li>
                <li>Orders are subject to acceptance and availability</li>
                <li>Bulk order quantities may qualify for special pricing</li>
                <li>Payment terms will be specified in individual quotations</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">9. Quality Assurance</h2>
              <p>
                We guarantee that all products meet our specified quality standards. Any quality issues must be reported within 7 days of delivery. We reserve the right to inspect and test products before shipment to ensure they meet our premium standards.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">10. Shipping and Delivery</h2>
              <p>
                Delivery terms and shipping costs will be specified in individual quotations. Risk of loss and title pass to the buyer upon delivery to the carrier. We work with reliable logistics partners to ensure safe and timely delivery.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">11. Limitation of Liability</h2>
              <p>
                Weavora Fabrics' liability is limited to the value of the products sold. We are not liable for any indirect, incidental, or consequential damages arising from your use of our products or services.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">12. Modifications</h2>
              <p>
                We may revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">13. Contact Information</h2>
              <div className="mt-4 p-4 bg-card rounded-lg border border-border">
                <p className="font-semibold text-primary">Weavora Fabrics</p>
                <p>Email: weavorafabrics@gmail.com</p>
                <p>Phone: +91 97884 32660, +91 97505 75270</p>
                <p>Address: 311D, Saminathan Nagar, Pasupathibalayam Post, Karur - 639004, Tamil Nadu</p>
              </div>
            </div>

            <div className="text-sm text-muted-foreground/75">
              <p>Last Updated: January 2026</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
