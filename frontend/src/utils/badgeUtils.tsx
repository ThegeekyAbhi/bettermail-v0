import { themeColors } from '@/lib/theme-constants';

// Enhanced category badge utilities with better dark mode support
export type Category = 'Work' | 'Personal' | 'Finance' | 'Social' | 'Promotions' | 'Updates' | 'Spam';
export type Priority = 'High' | 'Medium' | 'Low';

// Define colors that work well in both light and dark modes
export const categoryColors = {
  Work: {
    light: 'bg-blue-100 text-blue-800 border-blue-300',
    dark: 'dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700/50',
    icon: '💼',
    isHighAttention: true,
  },
  Personal: {
    light: 'bg-green-100 text-green-800 border-green-300',
    dark: 'dark:bg-green-900/30 dark:text-green-300 dark:border-green-700/50',
    icon: '👤',
    isHighAttention: false,
  },
  Finance: {
    light: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    dark: 'dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700/50',
    icon: '💰',
    isHighAttention: true,
  },
  Social: {
    light: 'bg-purple-100 text-purple-800 border-purple-300',
    dark: 'dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700/50',
    icon: '👥',
    isHighAttention: false,
  },
  Promotions: {
    light: 'bg-orange-100 text-orange-800 border-orange-300',
    dark: 'dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700/50',
    icon: '🎯',
    isHighAttention: false,
  },
  Updates: {
    light: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    dark: 'dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-700/50',
    icon: '📬',
    isHighAttention: false,
  },
  Spam: {
    light: 'bg-red-100 text-red-800 border-red-300',
    dark: 'dark:bg-red-900/30 dark:text-red-300 dark:border-red-700/50',
    icon: '🚫',
    isHighAttention: true,
  },
} as const;

export const priorityColors = {
  High: {
    light: 'bg-red-100 text-red-800 border-red-300',
    dark: 'dark:bg-red-900/30 dark:text-red-300 dark:border-red-700/50',
    icon: '🔴',
    isHighAttention: true,
  },
  Medium: {
    light: 'bg-amber-100 text-amber-800 border-amber-300',
    dark: 'dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-700/50',
    icon: '🟡',
    isHighAttention: false,
  },
  Low: {
    light: 'bg-slate-100 text-slate-800 border-slate-300',
    dark: 'dark:bg-slate-800/30 dark:text-slate-300 dark:border-slate-700/50',
    icon: '🟢',
    isHighAttention: false,
  },
} as const;

// Label colors that work well in both themes
export const labelColors = {
  work: {
    light: 'bg-blue-500',
    dark: 'dark:bg-blue-400',
    combined: 'bg-blue-500 dark:bg-blue-400',
  },
  personal: {
    light: 'bg-green-500',
    dark: 'dark:bg-green-400',
    combined: 'bg-green-500 dark:bg-green-400',
  },
  finance: {
    light: 'bg-yellow-500',
    dark: 'dark:bg-yellow-400',
    combined: 'bg-yellow-500 dark:bg-yellow-400',
  },
  important: {
    light: 'bg-red-500',
    dark: 'dark:bg-red-400',
    combined: 'bg-red-500 dark:bg-red-400',
  },
  default: {
    light: 'bg-slate-400',
    dark: 'dark:bg-slate-500',
    combined: 'bg-slate-400 dark:bg-slate-500',
  },
} as const;

export function getCategoryBadgeStyles(category: Category) {
  const config = categoryColors[category];
  if (!config) return null;

  return {
    className: `inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${config.light} ${config.dark} transition-colors`,
    icon: config.icon,
    isHighAttention: config.isHighAttention,
  };
}

export function getPriorityBadgeStyles(priority: Priority) {
  const config = priorityColors[priority];
  if (!config) return null;

  return {
    className: `inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${config.light} ${config.dark} transition-colors`,
    icon: config.icon,
    isHighAttention: config.isHighAttention,
  };
}

export function isHighAttentionCategory(category: Category): boolean {
  return categoryColors[category]?.isHighAttention || false;
}

export function isHighAttentionPriority(priority: Priority): boolean {
  return priorityColors[priority]?.isHighAttention || false;
}

export function getLabelColorClass(label: string): string {
  const normalizedLabel = label.toLowerCase();
  return labelColors[normalizedLabel as keyof typeof labelColors]?.combined || labelColors.default.combined;
}

// Badge component for consistent styling
export function Badge({ 
  children, 
  variant = 'default', 
  className = '' 
}: { 
  children: React.ReactNode; 
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'; 
  className?: string; 
}) {
  const variants = {
    default: themeColors.badges.secondary,
    primary: themeColors.badges.primary,
    secondary: themeColors.badges.secondary,
    success: themeColors.badges.success,
    warning: themeColors.badges.warning,
    error: themeColors.badges.error,
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${variants[variant]} ${className}`} >
      {children}
    </span>
  );
}
