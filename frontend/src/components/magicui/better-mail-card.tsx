"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, Zap, ArrowRight, Star, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DemoEmail {
    id: number;
    sender: string;
    subject: string;
    preview: string;
    category: 'urgent' | 'business' | 'personal' | 'newsletter';
    time: string;
    read: boolean;
    priority: 'high' | 'medium' | 'low';
}

const demoEmails: DemoEmail[] = [
    {
        id: 1,
        sender: "Sarah Chen",
        subject: "Q4 Budget Review Meeting",
        preview: "Hi team, I've scheduled our quarterly budget review for next Tuesday...",
        category: "business",
        time: "2m ago",
        read: false,
        priority: "high"
    },
    {
        id: 2,
        sender: "GitHub",
        subject: "Your weekly coding summary",
        preview: "You pushed 23 commits this week across 5 repositories...",
        category: "newsletter",
        time: "1h ago",
        read: true,
        priority: "low"
    },
    {
        id: 3,
        sender: "Mom",
        subject: "Sunday dinner plans",
        preview: "Don't forget about dinner this Sunday at 6 PM. I'm making your favorite...",
        category: "personal",
        time: "3h ago",
        read: false,
        priority: "medium"
    },
    {
        id: 4,
        sender: "Client Portal",
        subject: "Payment Due Reminder",
        preview: "Your invoice #2024-001 is due in 2 days. Please review and submit...",
        category: "urgent",
        time: "5h ago",
        read: false,
        priority: "high"
    }
];

const categoryColors = {
    urgent: "from-red-500 via-orange-500 to-red-600",
    business: "from-blue-500 via-indigo-500 to-blue-600",
    personal: "from-emerald-500 via-teal-500 to-emerald-600",
    newsletter: "from-purple-500 via-violet-500 to-purple-600"
};

const categoryIcons = {
    urgent: "🚨",
    business: "💼",
    personal: "👨‍👩‍👧‍👦",
    newsletter: "📧"
};

export default function BetterMailMagicCard() {
    const [selectedEmail, setSelectedEmail] = useState<number | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [processedEmails, setProcessedEmails] = useState<Set<number>>(new Set());
    const [hoveredEmail, setHoveredEmail] = useState<number | null>(null);

    const handleEmailProcess = async (emailId: number) => {
        if (processedEmails.has(emailId)) return;

        setIsProcessing(true);
        setSelectedEmail(emailId);

        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        setProcessedEmails(prev => new Set([...prev, emailId]));
        setIsProcessing(false);
        setSelectedEmail(null);
    };

    return (
        <div className="w-full max-w-7xl mx-auto p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative overflow-hidden"
            >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))] dark:bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" />
                    <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/20 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
                </div>

                {/* Main Card */}
                <motion.div
                    className="relative bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 rounded-3xl shadow-2xl shadow-slate-900/10 dark:shadow-slate-950/20 overflow-hidden"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                >
                    {/* Floating Orbs */}
                    <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-4 left-4 w-24 h-24 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />

                    {/* Header */}
                    <div className="relative p-8 border-b border-slate-200/50 dark:border-slate-700/50">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="relative p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25"
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Mail className="w-8 h-8 text-white" />
                                    <motion.div
                                        className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full flex items-center justify-center"
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <Sparkles className="w-2.5 h-2.5 text-white" />
                                    </motion.div>
                                </motion.div>

                                <div>
                                    <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                                        AI Email Intelligence
                                    </h2>
                                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                                        Experience the future of email management
                                    </p>
                                </div>
                            </div>

                            <motion.div
                                className="flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full border border-emerald-200 dark:border-emerald-800/50"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                <span className="text-emerald-700 dark:text-emerald-300 text-sm font-medium">
                                    AI Active
                                </span>
                            </motion.div>
                        </div>

                        {/* Stats Row */}
                        <div className="flex items-center gap-6 mt-6">
                            <StatsCard icon={<TrendingUp className="w-4 h-4" />} value="94%" label="Accuracy" color="emerald" />
                            <StatsCard icon={<Clock className="w-4 h-4" />} value="2.3s" label="Response Time" color="blue" />
                            <StatsCard icon={<Star className="w-4 h-4" />} value="4.9/5" label="User Rating" color="amber" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                        {/* Email List */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                                    Inbox Preview
                                </h3>
                                <motion.button
                                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition-colors"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Auto-Organize
                                    </span>
                                </motion.button>
                            </div>

                            <div className="space-y-3">
                                {demoEmails.map((email, index) => (
                                    <EmailCard
                                        key={email.id}
                                        email={email}
                                        index={index}
                                        isSelected={selectedEmail === email.id}
                                        isProcessed={processedEmails.has(email.id)}
                                        isHovered={hoveredEmail === email.id}
                                        onHover={() => setHoveredEmail(email.id)}
                                        onLeave={() => setHoveredEmail(null)}
                                        onClick={() => handleEmailProcess(email.id)}
                                        isProcessing={isProcessing && selectedEmail === email.id}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* AI Features */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-6">
                                AI-Powered Features
                            </h3>

                            <FeatureCard
                                icon={<Sparkles className="w-6 h-6" />}
                                title="Smart Categorization"
                                description="Automatically sorts emails into meaningful categories"
                                gradient="from-purple-500 to-pink-500"
                                delay={0}
                            />

                            <FeatureCard
                                icon={<Zap className="w-6 h-6" />}
                                title="Priority Detection"
                                description="Identifies urgent emails that need immediate attention"
                                gradient="from-blue-500 to-cyan-500"
                                delay={0.2}
                            />

                            <FeatureCard
                                icon={<CheckCircle className="w-6 h-6" />}
                                title="Smart Replies"
                                description="Generates contextually appropriate response suggestions"
                                gradient="from-emerald-500 to-teal-500"
                                delay={0.4}
                            />
                        </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="relative p-8 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-900/50 dark:to-slate-800/50 border-t border-slate-200/50 dark:border-slate-700/50">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                                    Ready to transform your inbox?
                                </h4>
                                <p className="text-slate-600 dark:text-slate-400 mt-1">
                                    Join thousands of professionals using BetterMail AI
                                </p>
                            </div>

                            <motion.button
                                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl shadow-lg shadow-blue-500/25 font-semibold"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                Get Started Free
                                <ArrowRight className="w-5 h-5" />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

const EmailCard = ({
    email,
    index,
    isSelected,
    isProcessed,
    isHovered,
    onHover,
    onLeave,
    onClick,
    isProcessing
}: {
    email: DemoEmail;
    index: number;
    isSelected: boolean;
    isProcessed: boolean;
    isHovered: boolean;
    onHover: () => void;
    onLeave: () => void;
    onClick: () => void;
    isProcessing: boolean;
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={cn(
                "relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer group",
                "hover:shadow-lg hover:shadow-slate-900/10 dark:hover:shadow-slate-950/20",
                !email.read && "bg-blue-50/50 dark:bg-blue-950/20 border-blue-200/50 dark:border-blue-800/30",
                email.read && "bg-white/50 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-700/30",
                isSelected && "ring-2 ring-blue-500 border-blue-300 dark:border-blue-600",
                isProcessed && "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-800/30"
            )}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            onClick={onClick}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
        >
            {/* Processing Animation */}
            <AnimatePresence>
                {isProcessing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent animate-pulse" />
                        <motion.div
                            className="absolute top-2 right-2 w-3 h-3 bg-blue-500 rounded-full"
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="relative z-10 flex items-start gap-4">
                {/* Category Badge */}
                <motion.div
                    className={cn(
                        "flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm",
                        `bg-gradient-to-br ${categoryColors[email.category]}`,
                        "shadow-lg"
                    )}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                >
                    {categoryIcons[email.category]}
                </motion.div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {email.sender}
                        </h4>
                        <div className="flex items-center gap-2">
                            {isProcessed && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center"
                                >
                                    <CheckCircle className="w-3 h-3 text-white" />
                                </motion.div>
                            )}
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                {email.time}
                            </span>
                        </div>
                    </div>

                    <h5 className="font-medium text-slate-700 dark:text-slate-300 mb-1 truncate">
                        {email.subject}
                    </h5>

                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                        {email.preview}
                    </p>

                    {/* Priority Indicator */}
                    <div className="flex items-center justify-between mt-3">
                        <div className={cn(
                            "px-2 py-1 rounded-full text-xs font-medium",
                            email.priority === 'high' && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
                            email.priority === 'medium' && "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
                            email.priority === 'low' && "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                        )}>
                            {email.priority} priority
                        </div>

                        <motion.div
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            whileHover={{ scale: 1.1 }}
                        >
                            <ArrowRight className="w-4 h-4 text-blue-500" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const FeatureCard = ({ icon, title, description, gradient, delay }: {
    icon: React.ReactNode;
    title: string;
    description: string;
    gradient: string;
    delay: number;
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
            className="group relative p-6 bg-white/50 dark:bg-slate-800/30 rounded-2xl border border-slate-200/50 dark:border-slate-700/30 hover:shadow-lg hover:shadow-slate-900/10 dark:hover:shadow-slate-950/20 transition-all duration-300"
            whileHover={{ scale: 1.02, y: -4 }}
        >
            <div className="flex items-start gap-4">
                <motion.div
                    className={cn(
                        "flex-shrink-0 p-3 rounded-xl bg-gradient-to-br text-white shadow-lg",
                        gradient
                    )}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                >
                    {icon}
                </motion.div>

                <div>
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                        {title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        {description}
                    </p>
                </div>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
        </motion.div>
    );
};

const StatsCard = ({ icon, value, label, color }: {
    icon: React.ReactNode;
    value: string;
    label: string;
    color: 'emerald' | 'blue' | 'amber';
}) => {
    const colorClasses = {
        emerald: "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30",
        blue: "text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30",
        amber: "text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30"
    };

    return (
        <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
        >
            <div className={cn("p-2 rounded-lg", colorClasses[color])}>
                {icon}
            </div>
            <div>
                <div className={cn("text-lg font-bold", colorClasses[color].split(' ')[0])}>{value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
            </div>
        </motion.div>
    );
};
