"use client";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/magicui/text-reveal";
import { SparklesCore } from "@/components/magicui/sparkles";
import { ArrowRight, Check, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";

const CTASection = () => {
    return (
        <section className="relative py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 dark:from-blue-700 dark:via-blue-800 dark:to-blue-900 overflow-hidden">
            {/* Background Effects */}
            <SparklesCore
                id="cta-sparkles"
                className="absolute inset-0"
                background="transparent"
                minSize={0.4}
                maxSize={1.2}
                particleDensity={80}
                particleColor="#ffffff"
            />

            <Container className="relative z-10">
                <div className="text-center">
                    {/* Main Headline with Text Reveal */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="mb-8"
                    >
                        <TextReveal className="text-4xl md:text-6xl font-bold text-white leading-tight">
                            Ready to Transform Your Email Experience?
                        </TextReveal>
                    </motion.div>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-10"
                    >
                        Join thousands of professionals who've already transformed their productivity with BetterMail's AI-powered email management.
                    </motion.p>

                    {/* Benefits List */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        viewport={{ once: true }}
                        className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10"
                    >
                        {[
                            "14-day free trial",
                            "No credit card required",
                            "Cancel anytime",
                            "Setup in 3 minutes"
                        ].map((benefit, index) => (
                            <div key={index} className="flex items-center gap-2 text-blue-100 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105">
                                <Check className="w-5 h-5 text-green-300" />
                                <span className="font-medium text-sm sm:text-base">{benefit}</span>
                            </div>
                        ))}
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                        viewport={{ once: true }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
                    >
                        <Link to="/login">
                            <Button
                                size="lg"
                                className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 group border-0 w-full sm:w-auto"
                            >
                                Start Free Trial Now
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Button
                            variant="outline"
                            size="lg"
                            className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 text-lg font-medium transition-all duration-300 w-full sm:w-auto"
                        >
                            Schedule Demo
                        </Button>
                    </motion.div>

                    {/* Social Proof */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.1 }}
                        viewport={{ once: true }}
                        className="text-blue-200"
                    >
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <div className="flex text-yellow-300">
                                <Star className="w-5 h-5" />
                                <Star className="w-5 h-5" />
                                <Star className="w-5 h-5" />
                                <Star className="w-5 h-5" />
                                <Star className="w-5 h-5" />
                            </div>
                            <span className="font-medium">Rated 4.9/5 by 1,200+ happy users</span>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
};

export default CTASection;
