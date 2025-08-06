import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ServicesSection from "@/components/services-section";
import ReviewsSection from "@/components/reviews-section";
import PortfolioSection from "@/components/portfolio-section";
import LocationSection from "@/components/location-section";
import Footer from "@/components/footer";
import FloatingBookButton from "@/components/floating-book-button";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ReviewsSection />
      <PortfolioSection />
      <LocationSection />
      <Footer />
      <FloatingBookButton />
    </div>
  );
}
