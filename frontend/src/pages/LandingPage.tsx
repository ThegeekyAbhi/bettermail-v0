import React from "react";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { DemoSection } from "@/components/landing/DemoSection";
import { TechStackSection } from "@/components/landing/TechStackSection";
import { CTASection } from "@/components/landing/CTASection";

const LandingPage = () => {
    return (
        <main>
            <HeroSection />
            <ProblemSection />
            <FeaturesSection />
            <DemoSection />
            <TechStackSection />
            <CTASection />
        </main>
    );
};

export default LandingPage;
