import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Policies | Manifest Pets",
  description: "Legal policies, shipping, and returns for Manifest Pets.",
};

export default function PoliciesPage() {
  return (
    <main className="min-h-screen bg-brand-background pt-24">
      <Navbar />
      
      <div className="mx-auto max-w-4xl px-6 py-12 md:px-24">
        <h1 className="mb-16 font-bebas text-5xl text-white md:text-7xl">MANIFEST PETS POLICIES</h1>
        
        <div className="flex flex-col gap-16 font-inter text-brand-text-secondary">
          <section id="returns" className="scroll-mt-32">
            <h2 className="mb-6 font-bebas text-3xl tracking-wide text-brand-text-primary">Returns & Refunds</h2>
            <p className="mb-4">We hold our products to the highest standards of quality. We offer a <strong>30-day guarantee on damaged or defective items</strong>.</p>
            <p>Because of our strict hygiene standards and to ensure every pet receives a brand new, uncontaminated product, we do not accept change-of-mind returns once an item has been dispatched. If your item arrives damaged, please contact us immediately with photos.</p>
          </section>

          <section id="shipping" className="scroll-mt-32">
            <h2 className="mb-6 font-bebas text-3xl tracking-wide text-brand-text-primary">Shipping Policy</h2>
            <p className="mb-4"><strong>Free International Shipping</strong></p>
            <p className="mb-4">We are proud to offer free worldwide shipping on all orders. Your pet&apos;s comfort shouldn&apos;t be limited by geography.</p>
            <ul className="list-inside list-disc space-y-2">
              <li><strong>Dispatch:</strong> 1-2 business days</li>
              <li><strong>Delivery:</strong> 6-12 days worldwide</li>
              <li><strong>Tracking:</strong> Provided via email once immediately dispatched</li>
            </ul>
          </section>

          <section id="privacy" className="scroll-mt-32">
            <h2 className="mb-6 font-bebas text-3xl tracking-wide text-brand-text-primary">Privacy Policy</h2>
            <p className="mb-4">Your privacy is important to us. We only collect information necessary to process your order and improve your shopping experience. We do not sell your personal data to third parties.</p>
            <p>Our store uses Meta Pixel for analytics and ad tracking. You can opt out of targeted advertising through your browser or device settings.</p>
          </section>

          <section id="terms" className="scroll-mt-32">
            <h2 className="mb-6 font-bebas text-3xl tracking-wide text-brand-text-primary">Terms of Service</h2>
            <p className="mb-4">By accessing our website and purchasing our products, you agree to be bound by these Terms of Service. Prices for our products are subject to change without notice.</p>
            <p>We reserve the right to refuse service to anyone for any reason at any time. Manifest Pets is not liable for any harm or injury resulting from the misuse of our products.</p>
          </section>

          <section id="contact" className="scroll-mt-32">
            <h2 className="mb-6 font-bebas text-3xl tracking-wide text-brand-text-primary">Contact Us</h2>
            <p className="mb-4">For any inquiries, issues with your order, or just to share photos of your pets enjoying our gear, please reach out to us.</p>
            <p><strong>Email:</strong> support@manifestpets.com</p>
            <p><strong>Hours:</strong> Monday - Friday, 9am - 5pm EST</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
