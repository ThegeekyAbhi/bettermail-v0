"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Sparkles, ArrowRight, CheckCircle, Clock, AlertTriangle, Star } from "lucide-react";
import { MagicCard } from "@/components/magicui/magic-card";

interface DemoEmail {
    id: number;
    sender: string;
    subject: string;
    preview: string;
    category: 'urgent' | 'business' | 'personal' | 'newsletter';
    priority: 'high' | 'medium' | 'low';
    time: string;
    read: boolean;
}

const demoEmails: DemoEmail[] = [
    {
        id: 1,
        sender: "Sarah Chen",
        subject: "Quarterly Budget Review",
        preview: "Hi team, I've scheduled our quarterly budget review for next Tuesday at 3 PM...",
        category: "business",
        priority: "high",
        time: "2m ago",
        read: false
    },
    {
        id: 2,
        sender: "GitHub",
        subject: "Weekly Coding Summary",
        preview: "You pushed 15 commits this week across 3 repositories. Your most active day was...",
        category: "newsletter",
        priority: "low",
        time: "1h ago",
        read: true
    },
    {
        id: 3,
        sender: "Mom",
        subject: "Sunday Dinner Plans",
        preview: "Don't forget about dinner this Sunday at 6 PM. I'm making your favorite lasagna...",
        category: "personal",
        priority: "medium",
        time: "3h ago",
        read: false
    },
    {
        id: 4,
        sender: "Invoice Portal",
        subject: "Payment Due Reminder",
        preview: "Your invoice #2024-001 is due in 2 days. Please review and submit payment...",
        category: "urgent",
        priority: "high",
        time: "5h ago",
        read: false
    }
];

const categoryColors = {
    urgent: "bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30",
    business: "bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30",
    personal: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    newsletter: "bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/30"
};

const priorityIcons = {
    high: AlertTriangle,
    medium: Clock,
    low: CheckCircle
};

export default function InteractiveEmailDemo() {
    const [selectedEmail, setSelectedEmail] = useState<number | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showAISummary, setShowAISummary] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        "Analyzing email content...",
        "Identifying key information...",
        "Generating smart summary...",
        "AI analysis complete!"
    ];

    const handleEmailClick = async (emailId: number) => {
        setSelectedEmail(emailId);
        setIsAnalyzing(true);
        setShowAISummary(false);
        setCurrentStep(0);

        // Simulate AI processing
        for (let i = 0; i < steps.length; i++) {
            setCurrentStep(i);
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        setIsAnalyzing(false);
        setShowAISummary(true);
    };

    const selectedEmailData = demoEmails.find(email => email.id === selectedEmail);

    return (
        <div className="w-full max-w-md mx-auto">
            <MagicCard
                className="p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-0 rounded-2xl"
                gradientFrom="#3b82f6"
                gradientTo="#8b5cf6"
                gradientOpacity={0.08}
            >
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-1.5 bg-blue-500/20 rounded-lg">
                        <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                            AI Email Intelligence
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                            Click any email to see AI in action
                        </p>
                    </div>
                </div>

                <div className="space-y-2">
                    {demoEmails.slice(0, 3).map((email) => (
                        <motion.div
                            key={email.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: email.id * 0.1 }}
                            onClick={() => handleEmailClick(email.id)}
                            className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 hover:shadow-sm ${
                                selectedEmail === email.id
                                    ? "border-blue-500/50 bg-blue-50/50 dark:bg-blue-950/30"
                                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                            }`}
                        >
                            <div className="flex items-start justify-between mb-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-medium text-slate-900 dark:text-white text-xs">
                                        {email.sender}
                                    </span>
                                    <span className={`px-1.5 py-0.5 text-xs rounded-full border ${categoryColors[email.category]}`}>
                                        {email.category}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1">
                                    {React.createElement(priorityIcons[email.priority], {
                                        className: `w-3 h-3 ${
                                            email.priority === 'high' ? 'text-red-500' :
                                            email.priority === 'medium' ? 'text-yellow-500' :
                                            'text-green-500'
                                        }`
                                    })}
                                    <span className="text-xs text-slate-500">{email.time}</span>
                                </div>
                            </div>
                            <h4 className="font-medium text-slate-900 dark:text-white mb-1 text-xs">
                                {email.subject}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                                {email.preview.slice(0, 50)}...
                            </p>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedEmail && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700"
                        >
                            {isAnalyzing ? (
                                <div className="flex items-center gap-2">
                                    <div className="animate-spin">
                                        <Sparkles className="w-4 h-4 text-blue-500" />
                                    </div>
                                    <span className="text-xs text-slate-600 dark:text-slate-400">
                                        {steps[currentStep]}
                                    </span>
                                </div>
                            ) : showAISummary ? (
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-blue-500" />
                                        <span className="font-medium text-slate-900 dark:text-white text-xs">
                                            AI Summary
                                        </span>
                                    </div>
                                    <div className="p-2 bg-white dark:bg-slate-900/50 rounded-lg">
                                        <p className="text-xs text-slate-700 dark:text-slate-300">
                                            {selectedEmailData?.category === 'urgent' && 
                                                "🚨 High Priority: Payment due in 2 days. Action required."
                                            }
                                            {selectedEmailData?.category === 'business' && 
                                                "📊 Meeting scheduled for quarterly budget review. Tuesday at 3 PM."
                                            }
                                            {selectedEmailData?.category === 'personal' && 
                                                "👨‍👩‍👧‍👦 Family dinner invitation for Sunday at 6 PM. Lasagna menu."
                                            }
                                            {selectedEmailData?.category === 'newsletter' && 
                                                "📈 Weekly development summary. 15 commits across 3 repositories."
                                            }
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-slate-500">
                                        <CheckCircle className="w-3 h-3 text-green-500" />
                                        <span>Auto-categorized</span>
                                    </div>
                                </div>
                            ) : null}
                        </motion.div>
                    )}
                </AnimatePresence>
            </MagicCard>
        </div>
    );
}
