import CareerFeaturesSection from "../components/landing/CareerFeaturesSection";
import HeroSection from "../components/landing/HeroSection";
import HowItWorksSection from "../components/landing/HowItWorksSection";
import InterviewPracticeSection from "../components/landing/InterviewPracticeSection";
import JobDiscoverySection from "../components/landing/JobDiscoverySection";
import LandingFooter from "../components/landing/LandingFooter";
import PricingSection from "../components/landing/PricingSection";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <HeroSection />
      <CareerFeaturesSection />
      <InterviewPracticeSection />
      <JobDiscoverySection />
      <HowItWorksSection />
      <PricingSection />
      <LandingFooter />
    </div>
  );
}
