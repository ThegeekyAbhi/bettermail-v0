"use client";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { MagicCard } from "@/components/magicui/magic-card";
import GridPattern from "@/components/magicui/grid-pattern";
import {
    Brain, Filter, Zap, Shield, BarChart3, MessageSquare
} from "lucide-react";

const FeaturesSection = () => {
    const features = [
        {
            icon: Brain,
            title: "AI Categorization",
            description: "Automatically sorts emails into smart categories like 'Urgent', 'Newsletter', and 'Promotions'.",
            gradientFrom: "#3b82f6",
            gradientTo: "#1e40af"
        },
        {
            icon: Filter,
            title: "Priority Scoring",
            description: "Each email gets an intelligent priority score based on sender, content, and your behavior.",
            gradientFrom: "#10b981",
            gradientTo: "#047857"
        },
        {
            icon: Zap,
            title: "Instant Summaries",
            description: "Get key points of long emails in seconds with AI-generated summaries and action items.",
            gradientFrom: "#f59e0b",
            gradientTo: "#b45309"
        },
        {
            icon: Shield,
            title: "Advanced Security",
            description: "Enterprise-grade encryption and spam protection keep your communications secure.",
            gradientFrom: "#ef4444",
            gradientTo: "#991b1b"
        },
        {
            icon: BarChart3,
            title: "Email Analytics",
            description: "Gain insights into your email patterns, response times, and productivity metrics.",
            gradientFrom: "#8b5cf6",
            gradientTo: "#5b21b6"
        },
        {
            icon: MessageSquare,
            title: "Smart Responses",
            description: "AI suggests contextually relevant replies and helps you respond faster with templates.",
            gradientFrom: "#06b6d4",
            gradientTo: "#0e7490"
        }
    ];

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-950">
            <Container>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-500 dark:from-neutral-200 dark:to-neutral-600 mb-6">
                        A Smarter Inbox, Not a Harder One
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        BetterMail transforms your email experience with intelligent features that learn, adapt, and automate your workflow.
                    </p>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <MagicCard
                                className="group h-full flex flex-col p-1 bg-white/5 dark:bg-black/5 rounded-2xl backdrop-blur-xl border border-white/10 dark:border-white/5"
                                gradientFrom={feature.gradientFrom}
                                gradientTo={feature.gradientTo}
                                gradientOpacity={0.15}
                            >
                                <div className="w-full h-full p-6 bg-transparent rounded-xl transition-all duration-300 flex flex-col">
                                    <GridPattern width={30} height={30} x={-1} y={-1} className="absolute inset-0 h-full w-full fill-black/[0.03] dark:fill-white/[0.03] stroke-black/5 dark:stroke-white/5 [mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="mb-4">
                                        <feature.icon className="w-8 h-8 text-slate-700 dark:text-slate-300 transition-colors duration-300 group-hover:text-slate-900 dark:group-hover:text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 transition-colors duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm flex-grow">
                                        {feature.description}
                                    </p>
                                </div>
                            </MagicCard>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default FeaturesSection;
