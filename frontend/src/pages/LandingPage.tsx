"use client";
import React from "react";
import { NavbarDemo } from "@/components/navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProblemSection from "@/components/landing/ProblemSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import DemoSection from "@/components/landing/DemoSection";
import TechStackSection from "@/components/landing/TechStackSection";
import CTASection from "@/components/landing/CTASection";
// import Footer from "@/components/ui/footer";

const LandingPage = () => {
    return (
        <NavbarDemo>
            <main className="min-h-screen bg-slate-50 dark:bg-black">

                <HeroSection />
                <ProblemSection />
                <FeaturesSection />
                <DemoSection />
                <TechStackSection />
                <CTASection />
            </main>
        </NavbarDemo>
    );
};

export default LandingPage;