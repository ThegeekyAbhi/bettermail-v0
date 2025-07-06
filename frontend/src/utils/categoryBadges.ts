import { cn } from '@/lib/utils';

// Email categories as defined in the backend
export const CATEGORIES = [
    'Important',      // Actionable, requires a response
    'Interested',     // Potential opportunity, follow-up needed
    'Meeting Booked', // Confirmation of a scheduled meeting
    'Marketing',      // Newsletters, promotional content
    'Spam',          // Unsolicited junk mail
    'General',       // Informational, no action needed
    'Personal',      // Non-work related
] as const;

export const PRIORITIES = ['High', 'Medium', 'Low'] as const;

export type Category = typeof CATEGORIES[number];
export type Priority = typeof PRIORITIES[number];

/**
 * Get badge styling for email categories with enhanced attention for important categories
 */
export function getCategoryBadgeStyles(category: Category): {
    className: string;
    icon?: string;
    shouldPulse?: boolean;
} {
    const baseClasses = "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border";
    
    switch (category) {
        case 'Important':
            return {
                className: cn(
                    baseClasses,
                    "bg-red-50 text-red-700 border-red-200",
                    "dark:bg-red-900/20 dark:text-red-300 dark:border-red-800/30"
                ),
                icon: "🔥",
                shouldPulse: false
            };
            
        case 'Interested':
            return {
                className: cn(
                    baseClasses,
                    "bg-orange-50 text-orange-700 border-orange-200",
                    "dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800/30"
                ),
                icon: "⭐",
                shouldPulse: false
            };
            
        case 'Meeting Booked':
            return {
                className: cn(
                    baseClasses,
                    "bg-green-50 text-green-700 border-green-200",
                    "dark:bg-green-900/20 dark:text-green-300 dark:border-green-800/30"
                ),
                icon: "📅",
                shouldPulse: false
            };
            
        case 'Personal':
            return {
                className: cn(
                    baseClasses,
                    "bg-purple-50 text-purple-700 border-purple-200",
                    "dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800/30"
                ),
                icon: "💜",
                shouldPulse: false
            };
            
        case 'Marketing':
            return {
                className: cn(
                    baseClasses,
                    "bg-blue-50 text-blue-700 border-blue-200",
                    "dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800/30"
                ),
                icon: "📧",
                shouldPulse: false
            };
            
        case 'Spam':
            return {
                className: cn(
                    baseClasses,
                    "bg-gray-50 text-gray-600 border-gray-200",
                    "dark:bg-gray-800/50 dark:text-gray-400 dark:border-gray-700/50"
                ),
                icon: "🗑️",
                shouldPulse: false
            };
            
        case 'General':
        default:
            return {
                className: cn(
                    baseClasses,
                    "bg-slate-50 text-slate-600 border-slate-200",
                    "dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700/50"
                ),
                icon: "📄",
                shouldPulse: false
            };
    }
}

/**
 * Get badge styling for email priorities
 */
export function getPriorityBadgeStyles(priority: Priority): {
    className: string;
    icon?: string;
} {
    const baseClasses = "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border";
    
    switch (priority) {
        case 'High':
            return {
                className: cn(
                    baseClasses,
                    "bg-red-50 text-red-700 border-red-200",
                    "dark:bg-red-900/20 dark:text-red-300 dark:border-red-800/30"
                ),
                icon: "🔴"
            };
            
        case 'Medium':
            return {
                className: cn(
                    baseClasses,
                    "bg-yellow-50 text-yellow-700 border-yellow-200",
                    "dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800/30"
                ),
                icon: "🟡"
            };
            
        case 'Low':
        default:
            return {
                className: cn(
                    baseClasses,
                    "bg-green-50 text-green-700 border-green-200",
                    "dark:bg-green-900/20 dark:text-green-300 dark:border-green-800/30"
                ),
                icon: "🟢"
            };
    }
}

/**
 * Get the display order for categories (important ones first)
 */
export function getCategoryPriority(category: Category): number {
    const priorityOrder: Record<Category, number> = {
        'Important': 1,
        'Interested': 2,
        'Meeting Booked': 3,
        'Personal': 4,
        'Marketing': 5,
        'General': 6,
        'Spam': 7
    };
    
    return priorityOrder[category] || 999;
}

/**
 * Check if a category needs special attention/highlighting
 */
export function isHighAttentionCategory(category: Category): boolean {
    return ['Important', 'Interested', 'Meeting Booked'].includes(category);
}
