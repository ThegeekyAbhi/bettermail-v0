import { cn } from '@/lib/utils';
import { Star, Paperclip, Flag, Tag, User } from 'lucide-react';
import { useState } from 'react';
import {
  getCategoryBadgeStyles,
  getPriorityBadgeStyles,
  isHighAttentionCategory,
  type Category,
  type Priority,
} from '@/utils/categoryBadges';

interface EmailPreviewProps {
  id: string;
  from: {
    name: string;
    email: string;
  };
  subject: string;
  preview: string;
  time: string;
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
  labels?: string[];
  category?: string;
  priority?: string;
  tags?: string[];
  onClick?: () => void;
}

export function EmailPreview({
  id,
  from,
  subject,
  preview,
  time,
  isRead,
  isStarred,
  hasAttachment,
  labels = [],
  category,
  priority,
  tags = [],
  onClick,
}: EmailPreviewProps) {
  const [starred, setStarred] = useState(isStarred);

  const toggleStar = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStarred(!starred);
  };

  const labelColors: Record<string, string> = {
    work: 'bg-blue-500',
    personal: 'bg-green-500',
    finance: 'bg-yellow-500',
    important: 'bg-red-500',
  };

  // Get enhanced badge styles
  const categoryBadge = category
    ? getCategoryBadgeStyles(category as Category)
    : null;
  const priorityBadge = priority
    ? getPriorityBadgeStyles(priority as Priority)
    : null;
  const isHighAttention = category
    ? isHighAttentionCategory(category as Category)
    : false;

  return (
    <div
      onClick={onClick}
      className={cn(
        'flex py-3 sm:py-4 px-3 sm:px-4 border-b dark:border-zinc-800/30 border-slate-200/40 dark:hover:bg-zinc-900/40 hover:bg-slate-100/60 cursor-pointer group transition-all duration-200 touch-target',
        !isRead &&
          'dark:bg-zinc-900/20 dark:border-zinc-700/40 bg-slate-100/40 border-slate-300/40',
        isHighAttention && 'ring-1 ring-blue-200 dark:ring-blue-900/50'
      )}
    >

        <button
          onClick={toggleStar}
          className="flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity duration-200 hover:scale-110 p-1 touch-target"
        >
          <Star
            className={cn(
              'h-4 w-4 transition-colors duration-200',
              starred
                ? 'text-yellow-400 fill-yellow-400'
                : 'dark:text-zinc-500 dark:hover:text-zinc-400 text-slate-500 hover:text-slate-600'
            )}
          />
        </button>
      {/* User Icon */}
      <div className="flex items-center mr-2 sm:mr-3">
        <div className="h-8 w-8 rounded-full bg-slate-600 dark:bg-zinc-600 flex items-center justify-center text-white text-sm font-medium mr-2">
          {from?.name?.charAt(0)?.toUpperCase() ||
            from?.email?.charAt(0)?.toUpperCase() ||
            'U'}
        </div>

      
      </div>

      <div className="min-w-0 flex-grow">
        <div className="flex items-center gap-2 mb-1.5">
          <span
            className={cn(
              'text-sm font-medium truncate flex-1',
              isRead
                ? 'dark:text-zinc-300 text-slate-600'
                : 'dark:text-zinc-100 text-slate-900'
            )}
          >
            {from?.name}
          </span>

          {/* Category and Priority badges */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {categoryBadge && (
              <span className={categoryBadge.className}>
                {categoryBadge.icon && (
                  <span className="text-xs">{categoryBadge.icon}</span>
                )}
                <span className="hidden sm:inline">{category}</span>
              </span>
            )}

            {priorityBadge && priority !== 'Low' && (
              <span className={priorityBadge.className}>
                {priorityBadge.icon && (
                  <span className="text-xs">{priorityBadge.icon}</span>
                )}
                <span className="hidden sm:inline">{priority}</span>
              </span>
            )}
          </div>

          <span className="text-xs dark:text-zinc-500 text-slate-500 flex-shrink-0 hidden sm:block">
            {time}
          </span>
        </div>

        <h4
          className={cn(
            'text-sm truncate mb-1 sm:mb-2 leading-relaxed',
            isRead
              ? 'dark:text-zinc-400 text-slate-500'
              : 'dark:text-zinc-200 text-slate-800 font-medium'
          )}
        >
          {subject}
        </h4>

        <div className="flex items-center gap-2">
          <p className="text-xs dark:text-zinc-500 text-slate-500 truncate flex-grow leading-relaxed">
            {preview}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            {hasAttachment && (
              <Paperclip className="h-3 w-3 dark:text-zinc-500 text-slate-500" />
            )}

            {labels.length > 0 && (
              <div className="flex gap-1">
                {labels.map((label) => (
                  <span
                    key={label}
                    className={`h-2 w-2 rounded-full ${
                      labelColors[label] || 'dark:bg-zinc-500 bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            )}

            {!isRead && (
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            )}

            {/* Mobile: Show time on smaller screens */}
            <span className="text-xs dark:text-zinc-500 text-slate-500 sm:hidden">
              {new Date(time).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
