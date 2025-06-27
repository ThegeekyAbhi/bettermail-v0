import { Section } from "../ui/section";
import { Container } from "../ui/container";
import { SparklesText } from "@/components/magicui/sparkles-text";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { ArrowRight, Mail, Zap, Shield } from "lucide-react";

export const HeroSection = () => {
    return (
        <Section className="relative min-h-screen bg-slate-50 py-32 dark:bg-slate-900 md:py-40">
            {/* Enhanced Grid Background */}
            <div
                className={cn(
                    "absolute inset-0",
                    "[background-size:40px_40px]",
                    "[background-image:linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]",
                    "dark:[background-image:linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]",
                )}
            />

            {/* Gradient Overlay for Depth */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-50 via-transparent to-blue-50/20 dark:from-slate-900 dark:via-transparent dark:to-blue-950/20"></div>

            {/* Radial Fade */}
            <div className="pointer-events-none absolute inset-0 bg-slate-50 [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)] dark:bg-slate-900"></div>

            <Container className="relative z-10">
                <div className="flex flex-col items-center text-center">
                    {/* Badge */}
                    <div className="mb-8 inline-flex items-center rounded-full border border-slate-200 bg-white/50 px-4 py-2 text-sm text-slate-600 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                        <Zap className="mr-2 h-4 w-4 text-blue-500" />
                        AI-Powered Email Management
                    </div>

                    {/* Main Headline */}
                    <SparklesText
                        className="mb-6 text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100 md:text-6xl lg:text-7xl"
                    >
                        Your Inbox, Intelligently Reimagined
                    </SparklesText>

                    {/* Subheading */}
                    <p className="mb-8 max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-400 md:text-2xl">
                        Transform email chaos into organized intelligence. Our AI automatically
                        <span className="font-semibold text-blue-600 dark:text-blue-400"> categorizes</span>,
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400"> prioritizes</span>, and
                        <span className="font-semibold text-purple-600 dark:text-purple-400"> organizes</span> your inbox.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mb-12 flex flex-col gap-4 sm:flex-row">
                        <Link
                            to="/signup"
                            className={cn(
                                "group inline-flex h-14 items-center justify-center rounded-lg bg-blue-600 px-8 text-base font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600",
                            )}
                        >
                            Start Free Trial
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <button className="inline-flex h-14 items-center justify-center rounded-lg border-2 border-slate-300 bg-white/50 px-8 text-base font-semibold text-slate-700 backdrop-blur-sm transition-all hover:bg-white hover:shadow-lg dark:border-slate-600 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800">
                            <Mail className="mr-2 h-5 w-5" />
                            Watch Demo
                        </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex flex-col items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4 text-green-500" />
                            <span>Enterprise-grade security • No credit card required</span>
                        </div>

                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                <span>14-day free trial</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                                <span>Cancel anytime</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                                <span>Setup in 2 minutes</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
};
