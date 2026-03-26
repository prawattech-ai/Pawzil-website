import Navbar from "@/components/Navbar";
import MarqueeBanner from "@/components/MarqueeBanner";
import Hero from "@/components/Hero";
import SwipeManifesto from "@/components/SwipeManifesto";
import Truth from "@/components/Truth";
import Collection from "@/components/Collection";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import ManifestBanner from "@/components/ManifestBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <MarqueeBanner variant="dark" />
      <Hero />
      <SwipeManifesto />
      <div id="gear">
        <Truth />
      </div>
      <Collection />
      <MarqueeBanner variant="red" />
      <TestimonialCarousel />
      <div id="faqs">
        <FAQ />
      </div>
      <div id="own-yours">
        <CTA />
      </div>
      <ManifestBanner />
      <Footer />
    </main>
  );
}
