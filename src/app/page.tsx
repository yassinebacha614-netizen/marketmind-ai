import { Hero } from "@/components/marketing/Hero";
import { Features } from "@/components/marketing/Features";
import { PricingSection } from "@/components/marketing/Pricing";
import { Footer } from "@/components/marketing/Footer";

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Features />
      <PricingSection />
      <Footer />
    </div>
  );
}
