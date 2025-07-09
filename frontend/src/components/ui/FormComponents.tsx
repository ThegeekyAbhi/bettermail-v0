import React from 'react';
import { themeColors } from '@/lib/theme-constants';
import { cn } from '@/lib/utils';

interface FormCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormCard({
  title,
  description,
  children,
  className = '',
}: FormCardProps) {
  return (
    <div
      className={cn(
        `${themeColors.background.card} ${themeColors.border.primary} border backdrop-blur-sm shadow-sm rounded-lg p-6 space-y-4`,
        className
      )}
    >
      <div className="space-y-1">
        <h3 className={`text-lg font-semibold ${themeColors.text.primary}`}>
          {title}
        </h3>
        {description && (
          <p className={`text-sm ${themeColors.text.muted} text-readable`}>
            {description}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

interface FormFieldProps {
  label: string;
  description?: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

export function FormField({
  label,
  description,
  error,
  children,
  required = false,
  className = '',
}: FormFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <label
        className={`text-sm font-medium ${themeColors.text.primary} block`}
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {description && (
        <p className={`text-xs ${themeColors.text.muted} text-readable`}>
          {description}
        </p>
      )}
      {children}
      {error && (
        <p className={`text-xs ${themeColors.status.error} text-readable`}>
          {error}
        </p>
      )}
    </div>
  );
}

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function FormInput({ error, className = '', ...props }: FormInputProps) {
  return (
    <input
      className={cn(
        `w-full ${themeColors.input.base} rounded-lg px-3 py-2 text-sm ${themeColors.input.focus} transition-all duration-200`,
        error && 'border-red-500 focus:border-red-500 focus:ring-red-500/50',
        className
      )}
      {...props}
    />
  );
}

interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export function FormTextarea({
  error,
  className = '',
  ...props
}: FormTextareaProps) {
  return (
    <textarea
      className={cn(
        `w-full ${themeColors.input.base} rounded-lg px-3 py-2 text-sm ${themeColors.input.focus} transition-all duration-200 resize-none`,
        error && 'border-red-500 focus:border-red-500 focus:ring-red-500/50',
        className
      )}
      {...props}
    />
  );
}

interface FormSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  options: Array<{ value: string; label: string }>;
}

export function FormSelect({
  error,
  options,
  className = '',
  ...props
}: FormSelectProps) {
  return (
    <select
      className={cn(
        `w-full ${themeColors.input.base} rounded-lg px-3 py-2 text-sm ${themeColors.input.focus} transition-all duration-200`,
        error && 'border-red-500 focus:border-red-500 focus:ring-red-500/50',
        className
      )}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

interface FormButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export function FormButton({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: FormButtonProps) {
  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg hover:shadow-xl',
    secondary: `${themeColors.background.elevated} ${themeColors.text.primary} ${themeColors.hover.primary} ${themeColors.border.primary} border`,
    outline: `border ${themeColors.border.primary} ${themeColors.text.primary} ${themeColors.hover.primary}`,
    ghost: `${themeColors.hover.primary} ${themeColors.text.secondary} ${themeColors.hover.text}`,
    danger:
      'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg hover:shadow-xl',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={cn(
        `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed touch-target`,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}

interface FormSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function FormSwitch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
}: FormSwitchProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <label
          className={`text-sm font-medium ${themeColors.text.primary} block`}
        >
          {label}
        </label>
        {description && (
          <p className={`text-xs ${themeColors.text.muted} text-readable mt-1`}>
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => !disabled && onCheckedChange(!checked)}
        disabled={disabled}
        className={cn(
          'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          checked
            ? 'bg-blue-600'
            : `${themeColors.background.muted} ${themeColors.border.primary} border`
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200',
            checked ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );
}
