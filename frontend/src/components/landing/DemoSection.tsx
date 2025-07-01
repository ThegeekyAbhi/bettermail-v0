"use client";
import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Play, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Safari } from "@/components/magicui/safari";
import BackgroundShine from "@/components/ui/background-shine";

const DemoSection = () => {
    const stats = [
        { value: "3 minutes", label: "Setup time", description: "From signup to organized inbox" },
        { value: "89%", label: "Time saved", description: "Reduction in email management time" },
        { value: "Zero", label: "Learning curve", description: "Works automatically from day one" }
    ];

    return (
        <section className="py-24 bg-white dark:bg-slate-950">
            <Container>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-full text-green-700 dark:text-green-300 text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        See It In Action
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-6">
                        Watch BetterMail Transform Your Workflow
                    </h2>
                    <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        See how our AI works on a real-world inbox to categorize, summarize, and prioritize emails for you.
                    </p>
                </motion.div>

                {/* Interactive Demo */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="relative mb-16 flex justify-center"
                >
                    <Safari
                        width={1000}
                        height={600}
                        imageSrc="/../README-ASSETS/AI-suggestions.png"
                        url="bettermail.app"
                    />
                </motion.div>


                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                        >
                            <BackgroundShine className="p-6 text-center">
                                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
                                    {stat.label}
                                </div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                    {stat.description}
                                </div>
                            </BackgroundShine>
                        </motion.div>
                    ))}
                </div>

                {/* Before/After Comparison */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
                >
                    {/* Before */}
                    <BackgroundShine className="p-6 border-red-300 dark:border-red-800/50">
                        <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-4">Before BetterMail</h3>
                        <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                            <li className="flex items-start gap-3">
                                <span className="text-red-500 mt-1">✕</span>
                                <span>Inbox overflowing with 1000+ unread emails.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-red-500 mt-1">✕</span>
                                <span>Important messages lost in a sea of newsletters.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-red-500 mt-1">✕</span>
                                <span>Hours wasted daily on manual sorting and deleting.</span>
                            </li>
                        </ul>
                    </BackgroundShine>

                    {/* After */}
                    <BackgroundShine className="p-6 border-green-300 dark:border-green-800/50">
                        <h3 className="text-xl font-bold text-green-600 dark:text-green-400 mb-4">After BetterMail</h3>
                        <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                            <li className="flex items-start gap-3">
                                <span className="text-green-500 mt-1">✓</span>
                                <span>Consistent Inbox Zero with automated categorization.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-green-500 mt-1">✓</span>
                                <span>Priority emails surfaced instantly by AI.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-green-500 mt-1">✓</span>
                                <span>Reclaimed 5+ hours per week for focused work.</span>
                            </li>
                        </ul>
                    </BackgroundShine>
                </motion.div>

                {/* Testimonial */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <BackgroundShine className="p-8 mb-6">
                        <p className="text-lg text-slate-700 dark:text-slate-300 italic mb-6">
                            "BetterMail didn't just clean my inbox; it gave me back my sanity. I can't imagine my workday without it now. It's the first app I open and the last one I close."
                        </p>
                        <div className="flex items-center justify-center">
                            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Sarah, Marketing Manager" className="w-12 h-12 rounded-full mr-4" />
                            <div>
                                <div className="font-bold text-slate-900 dark:text-white">Sarah, Marketing Manager</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400">Acme Inc.</div>
                            </div>
                        </div>
                    </BackgroundShine>

                    <Link to="/login" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 font-semibold group">
                        Start your own success story
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            </Container>
        </section>
    );
};

export default DemoSection;
