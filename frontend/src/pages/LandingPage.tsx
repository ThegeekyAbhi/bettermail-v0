'use client';
import { NavbarDemo } from '@/components/navbar';
import HeroSection from '@/components/landing/HeroSection';
import ProblemSection from '@/components/landing/ProblemSection';
import DemoSection from '@/components/landing/DemoSection';
import TechStackSection from '@/components/landing/TechStackSection';
import FeaturesCard from '@/components/landing/FeaturesCard';
// import Footer from "@/components/ui/footer";

const LandingPage = () => {
  return (
    <NavbarDemo>
      <main className="min-h-screen max-w-screen overflow-hidden pt-10 bg-neutral-100 text-neutral-900 dark:text-neutral-50 dark:bg-neutral-800">
        <HeroSection />
        <DemoSection />
        <ProblemSection />
        <FeaturesCard />
        <TechStackSection />
        {/* <CTASection /> */}
      </main>
    </NavbarDemo>
  );
};

export default LandingPage;
