// Theme constants for consistent styling across the app

export const themeColors = {
  // Background colors
  background: {
    primary: 'bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100',
    secondary: 'dark:bg-zinc-900/80 bg-white/80',
    card: 'dark:bg-zinc-900/60 bg-white/60',
    elevated: 'dark:bg-zinc-800/80 bg-slate-100/80',
    muted: 'dark:bg-zinc-800/40 bg-slate-100/40',
  },
  
  // Text colors with improved contrast
  text: {
    primary: 'dark:text-zinc-100 text-slate-900',
    secondary: 'dark:text-zinc-300 text-slate-700',
    muted: 'dark:text-zinc-400 text-slate-600',
    subtle: 'dark:text-zinc-500 text-slate-500',
    placeholder: 'dark:placeholder-zinc-400 placeholder-slate-500',
  },
  
  // Border colors
  border: {
    primary: 'dark:border-zinc-800/50 border-slate-200/60',
    secondary: 'dark:border-zinc-800/30 border-slate-200/30',
    muted: 'dark:border-zinc-700/30 border-slate-300/30',
  },
  
  // Interactive states
  hover: {
    primary: 'dark:hover:bg-zinc-800/60 hover:bg-slate-100/60',
    secondary: 'dark:hover:bg-zinc-800/30 hover:bg-slate-100/30',
    text: 'dark:hover:text-zinc-200 hover:text-slate-900',
  },
  
  // Form elements
  input: {
    base: 'dark:bg-zinc-800/80 dark:border-zinc-700/60 dark:text-zinc-100 dark:placeholder-zinc-400 bg-white border-slate-300/80 text-slate-900 placeholder-slate-500',
    focus: 'focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50',
  },
  
  // Status colors
  status: {
    success: 'dark:text-emerald-400 text-emerald-600',
    warning: 'dark:text-amber-400 text-amber-600',
    error: 'dark:text-red-400 text-red-600',
    info: 'dark:text-blue-400 text-blue-600',
  },
  
  // Badge colors with improved contrast
  badges: {
    primary: 'dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700/50 bg-blue-100/80 text-blue-700 border-blue-300/50',
    secondary: 'dark:bg-zinc-800/60 dark:text-zinc-300 dark:border-zinc-700/50 bg-slate-200/80 text-slate-700 border-slate-300/50',
    success: 'dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-700/50 bg-emerald-100/80 text-emerald-700 border-emerald-300/50',
    warning: 'dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-700/50 bg-amber-100/80 text-amber-700 border-amber-300/50',
    error: 'dark:bg-red-900/50 dark:text-red-300 dark:border-red-700/50 bg-red-100/80 text-red-700 border-red-300/50',
  },
} as const;

// Helper function to combine theme classes
export const cn = (...classes: (string | undefined | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

// Commonly used button styles
export const buttonVariants = {
  primary: 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg hover:shadow-xl transition-all duration-200',
  secondary: `${themeColors.background.elevated} ${themeColors.text.primary} ${themeColors.hover.primary} ${themeColors.border.primary} border transition-all duration-200`,
  ghost: `${themeColors.hover.primary} ${themeColors.text.secondary} ${themeColors.hover.text} transition-all duration-200`,
  outline: `border ${themeColors.border.primary} ${themeColors.text.primary} ${themeColors.hover.primary} transition-all duration-200`,
} as const;

// Icon wrapper styles for consistent sizing
export const iconStyles = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-8 w-8',
} as const;

// Card styles for consistency
export const cardStyles = {
  base: `${themeColors.background.card} ${themeColors.border.primary} border backdrop-blur-sm shadow-sm rounded-lg`,
  elevated: `${themeColors.background.elevated} ${themeColors.border.primary} border backdrop-blur-sm shadow-md rounded-lg`,
  interactive: `${themeColors.background.card} ${themeColors.border.primary} border backdrop-blur-sm shadow-sm rounded-lg ${themeColors.hover.primary} transition-all duration-200 cursor-pointer`,
} as const;
