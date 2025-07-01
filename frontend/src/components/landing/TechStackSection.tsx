"use client";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import BackgroundShine from "@/components/ui/background-shine";

const TechStackSection = () => {
    const technologies = [
        {
            name: "OpenAI GPT-4",
            category: "AI & Machine Learning",
            description: "Advanced language understanding for email intelligence",
            logo: "🤖"
        },
        {
            name: "Node.js",
            category: "Backend",
            description: "Scalable server infrastructure for real-time processing",
            logo: "⚡"
        },
        {
            name: "TypeScript",
            category: "Development",
            description: "Type-safe code for reliable email management",
            logo: "📘"
        },
        {
            name: "PostgreSQL",
            category: "Database",
            description: "Secure and reliable data storage",
            logo: "🐘"
        },
        {
            name: "Redis",
            category: "Caching",
            description: "Lightning-fast email retrieval and caching",
            logo: "🔴"
        },
        {
            name: "AWS",
            category: "Cloud Infrastructure",
            description: "Enterprise-grade hosting and scalability",
            logo: "☁️"
        }
    ];

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900">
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
                        Built on a Foundation of Excellence
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        We use cutting-edge, reliable technologies to deliver a secure, scalable, and high-performance email experience.
                    </p>
                </motion.div>

                {/* Tech Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                        >
                            <BackgroundShine className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="text-3xl">{tech.logo}</div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">
                                            {tech.name}
                                        </h3>
                                        <div className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">
                                            {tech.category}
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            {tech.description}
                                        </p>
                                    </div>
                                </div>
                            </BackgroundShine>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default TechStackSection;
