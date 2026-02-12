import Navbar from "@/components/sections/navbar";
import HeroSection from "@/components/sections/hero";
import TrustLogos from "@/components/sections/trust-logos";
import CoreFeatures from "@/components/sections/core-features";
import IntegrationGrid from "@/components/sections/integration-grid";
import Testimonials from "@/components/sections/testimonials";
import Resources from "@/components/sections/resources";
import CTAFooter from "@/components/sections/cta-footer";
import Footer from "@/components/sections/footer";
import LanguageSwitcher from "@/components/sections/language-switcher";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <HeroSection />
      <TrustLogos />
      <CoreFeatures />
      <IntegrationGrid />
      <Testimonials />
      <Resources />
      <CTAFooter />
      <Footer />
      <LanguageSwitcher />
    </div>
  );
}
