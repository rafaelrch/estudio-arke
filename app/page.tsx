import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogosStrip from "@/components/LogosStrip";
import FeaturedWork from "@/components/FeaturedWork";
import Services from "@/components/Services";
import MapaSection from "@/components/MapaSection";
import Stats from "@/components/Stats";
import Founder from "@/components/Founder";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#fbf9f5" }}>
      <Navbar />

      {/* Hero with top padding for fixed nav */}
      <div className="px-4 pt-4">
        <Hero />
      </div>

      <LogosStrip />
      <FeaturedWork />

      {/* Dark sections grouped */}
      <div className="px-4">
        <Services />
        <MapaSection />
        <Stats />
        <Founder />
      </div>

      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
