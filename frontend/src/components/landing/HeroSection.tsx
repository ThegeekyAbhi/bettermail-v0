"use client";
import { motion } from "framer-motion";
import { Zap, ArrowRight, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import GridPattern from "@/components/magicui/grid-pattern";
import { SparklesText } from "@/components/magicui/sparkles-text";
import { FollowerPointerCard } from "@/components/ui/following-pointer";
import InteractiveEmailDemo from "./InteractiveEmailDemo";
import { cn } from "@/lib/utils";

const HeroSection = () => {
    return (
        <section className="relative min-h-screen w-full overflow-hidden">
            <GridPattern
                width={40}
                height={40}
                x={-1}
                y={-1}
                className={cn(
                    "[mask-image:radial-gradient(1200px_circle_at_center,white,transparent)]",
                    "absolute inset-0 h-full w-full stroke-slate-300/20 dark:stroke-slate-700/20",
                )}
            />
            <Container className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-screen py-20 gap-12">
                {/* Left Content */}
                <div className="flex-1 max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm font-medium text-blue-700 bg-blue-100/80 border border-blue-200 rounded-full dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50 backdrop-blur-sm"
                    >
                        <Zap className="w-4 h-4" />
                        <span>AI-Powered Email Intelligence</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mb-8"
                    >
                        <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                            Your Inbox, <br />
                            <SparklesText>
                                Intelligently Reimagined
                            </SparklesText>
                        </h1>
                        <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                            Stop drowning in emails. BetterMail's AI automatically
                            categorizes, prioritizes, and organizes your inbox so you can
                            focus on what matters most.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 mb-8"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium"
                        >
                            <Link to="/signup">
                                Start Free Trial
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="px-8 py-3 rounded-xl font-medium border-slate-300 dark:border-slate-700"
                        >
                            <Link to="/demo">
                                Watch Demo
                            </Link>
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400"
                    >
                        <div className="flex items-center gap-1">
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <span className="ml-1 font-medium">4.9/5</span>
                        </div>
                        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
                        <span>No credit card required</span>
                        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
                        <span>Free 14-day trial</span>
                    </motion.div>
                </div>

                {/* Right Content - Interactive Demo */}
                <div className="flex-1 max-w-lg">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-black/20 overflow-hidden"
                    >

                        <div className="transform transition-transform duration-300">
                            <InteractiveEmailDemo />
                        </div>

                    </motion.div>
                </div>
            </Container>
        </section>
    );
};

export default HeroSection;
