import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-royal">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-outfit font-bold text-4xl md:text-5xl text-white mb-6">Privacy Policy</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto">
            Your privacy is important to us. Read how Weavora Fabrics protects your personal information.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">1. Introduction</h2>
              <p>
                Welcome to Weavora Fabrics ("Company," "we," "our," "us"). We are committed to protecting your privacy and ensuring you have a positive experience on our website. This Privacy Policy explains our online information practices and the choices you can make about the way your information is used.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">2. Information We Collect</h2>
              <p>
                We may collect information about you in various ways, including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                <li>Information you voluntarily provide when contacting us or requesting a quote</li>
                <li>Your name, email address, phone number, and company details</li>
                <li>Information about your product interests and preferences</li>
                <li>Communications and correspondence with our team</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">3. How We Use Your Information</h2>
              <p>
                We use the information we collect for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                <li>Responding to your inquiries and providing customer service</li>
                <li>Processing orders and delivering our products</li>
                <li>Sending product information and updates you have requested</li>
                <li>Improving our website and services</li>
                <li>Complying with legal obligations</li>
                <li>Marketing and promotional purposes (with your consent)</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">4. Information Protection</h2>
              <p>
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure. We encourage you to use caution when providing information online.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">5. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party websites before providing your information.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">6. Cookies and Tracking</h2>
              <p>
                Our website may use cookies and similar tracking technologies to enhance your browsing experience. You can control cookie settings through your browser preferences. For more information about how we use cookies, please contact us.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">7. Your Rights</h2>
              <p>
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
                <li>Contact us with any privacy concerns</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">8. Children's Privacy</h2>
              <p>
                Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child under 13, we will take steps to delete such information promptly.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">9. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy periodically to reflect changes in our practices. We will notify you of any material changes by posting the updated policy on this page with an updated "Last Updated" date.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-2xl text-primary mb-4">10. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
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
