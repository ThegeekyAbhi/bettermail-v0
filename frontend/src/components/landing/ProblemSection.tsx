import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Mail, AlertTriangle, TrendingDown } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { MagicCard } from "@/components/magicui/magic-card";
import GridPattern from "@/components/magicui/grid-pattern";

const ProblemSection = () => {
    const problems = [
        {
            icon: Clock,
            stat: "2.5 hours",
            description: "Average time spent daily managing emails",
            detail: "That's 12.5 hours per week lost to inbox chaos"
        },
        {
            icon: AlertTriangle,
            stat: "67%",
            description: "Of important emails get buried and missed",
            detail: "Critical messages lost in the noise"
        },
        {
            icon: TrendingDown,
            stat: "40%",
            description: "Drop in productivity due to email overload",
            detail: "Constant interruptions break your focus"
        },
        {
            icon: Mail,
            stat: "144",
            description: "Average emails received per day",
            detail: "And growing every year"
        }
    ];

    return (
        <section className="relative py-24 overflow-hidden">
            <Container>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="text-center mb-16 relative z-10"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-500 dark:from-neutral-200 dark:to-neutral-600 mb-6">
                        Your Inbox is a Leaky Bucket
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        Traditional email wasn't built for the modern flood of communication, leaving you overwhelmed, disorganized, and unproductive.
                    </p>
                </motion.div>

                {/* Problem Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                    {problems.map((problem, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                        >
                            <MagicCard
                                className="group h-full flex flex-col items-start text-left p-0 bg-white/10 dark:bg-black/10 rounded-2xl backdrop-blur-lg border border-white/20 dark:border-white/10"
                                gradientFrom="#3b82f6"
                                gradientTo="#60a5fa"
                                gradientOpacity={0.15}
                            >
                                <div className="w-full h-full p-6 rounded-xl transition-all duration-300">
                                    <GridPattern width={40} height={40} x={-1} y={-1} className="absolute inset-0 h-full w-full fill-black/10 dark:fill-white/10 stroke-black/20 dark:stroke-white/20 [mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="mb-5 p-3 inline-block rounded-full bg-blue-500/10 border border-blue-500/20 transition-transform duration-300 group-hover:scale-110">
                                        <problem.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-3 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                        {problem.stat}
                                    </h3>
                                    <p className="font-medium text-slate-700 dark:text-slate-300 mb-2 text-base flex-grow">
                                        {problem.description}
                                    </p>
                                    <p className="text-sm text-slate-500 dark:text-slate-500">
                                        {problem.detail}
                                    </p>
                                </div>
                            </MagicCard>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="text-center mt-16 relative z-10"
                >
                    <p className="text-lg text-slate-700 dark:text-slate-300 font-medium">
                        It's not your fault. It's the tool's.
                    </p>
                </motion.div>
            </Container>
        </section>
    );
};

export default ProblemSection;
