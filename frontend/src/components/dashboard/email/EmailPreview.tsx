import { cn } from '@/lib/utils';
import { Star, Paperclip, Circle } from 'lucide-react';
import { useState } from 'react';
import {
  getCategoryBadgeStyles,
  getPriorityBadgeStyles,
  isHighAttentionCategory,
  getLabelColorClass,
  type Category,
  type Priority,
} from '@/utils/badgeUtils.tsx';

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
  onClick,
}: EmailPreviewProps) {
  const [starred, setStarred] = useState(isStarred);
  const [isHovered, setIsHovered] = useState(false);

  const toggleStar = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStarred(!starred);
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

  // Format time display
  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    const now = new Date();
    const diffInHours =
      Math.abs(now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    } else if (diffInHours < 168) {
      // 7 days
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group relative px-4 py-3 cursor-pointer transition-all duration-200 border-l-2',
        // Base styles
        'hover:bg-slate-50/80 dark:hover:bg-zinc-900/50',
        // Read/unread styles
        isRead
          ? 'bg-white/60 dark:bg-zinc-950/60 border-l-transparent'
          : 'bg-slate-50/90 dark:bg-zinc-900/40 border-l-blue-500/60 dark:border-l-blue-400/60',
        // High attention styles
        isHighAttention && 'ring-1 ring-blue-200/60 dark:ring-blue-900/40',
        // Hover effect
        isHovered && 'shadow-sm'
      )}
    >
      {/* Selection indicator */}
      <div className="absolute left-0 top-0 h-full w-0.5 bg-blue-500 dark:bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      <div className="flex items-start gap-3">
        {/* Star button */}
        <button
          onClick={toggleStar}
          className={cn(
            'flex-shrink-0 p-1 rounded-full transition-all duration-200 mt-0.5',
            'opacity-40 group-hover:opacity-80 hover:opacity-100 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
          )}
          aria-label={starred ? 'Unstar email' : 'Star email'}
        >
          <Star
            className={cn(
              'h-4 w-4 transition-all duration-200',
              starred
                ? 'text-yellow-500 fill-yellow-500'
                : 'text-slate-400 dark:text-zinc-600 hover:text-yellow-500'
            )}
          />
        </button>

        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-zinc-600 dark:to-zinc-700 flex items-center justify-center text-white text-xs font-medium shadow-sm">
            {from?.name?.charAt(0)?.toUpperCase() ||
              from?.email?.charAt(0)?.toUpperCase() ||
              'U'}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span
                className={cn(
                  'text-sm font-medium truncate',
                  isRead
                    ? 'text-slate-700 dark:text-zinc-300'
                    : 'text-slate-900 dark:text-zinc-100'
                )}
              >
                {from?.name}
              </span>

              {/* Unread indicator */}
              {!isRead && (
                <Circle className="h-2 w-2 text-blue-500 dark:text-blue-400 fill-current flex-shrink-0" />
              )}
            </div>

            {/* Time */}
            <span className="text-xs text-slate-500 dark:text-zinc-500 flex-shrink-0">
              {formatTime(time)}
            </span>
          </div>

          {/* Subject */}
          <h4
            className={cn(
              'text-sm leading-relaxed truncate mb-1',
              isRead
                ? 'text-slate-600 dark:text-zinc-400'
                : 'text-slate-900 dark:text-zinc-100 font-medium'
            )}
          >
            {subject}
          </h4>

          {/* Preview and metadata */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-slate-500 dark:text-zinc-500 truncate flex-1 leading-relaxed">
              {preview}
            </p>

            {/* Metadata */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {/* Category badge */}
              {categoryBadge && (
                <span
                  className={cn(
                    categoryBadge.className,
                    'text-xs px-1.5 py-0.5'
                  )}
                >
                  {categoryBadge.icon && (
                    <span className="text-xs mr-1">{categoryBadge.icon}</span>
                  )}
                  <span className="hidden sm:inline">{category}</span>
                </span>
              )}

              {/* Priority badge */}
              {priorityBadge && priority !== 'Low' && (
                <span
                  className={cn(
                    priorityBadge.className,
                    'text-xs px-1.5 py-0.5'
                  )}
                >
                  {priorityBadge.icon && (
                    <span className="text-xs mr-1">{priorityBadge.icon}</span>
                  )}
                  <span className="hidden sm:inline">{priority}</span>
                </span>
              )}

              {/* Attachment indicator */}
              {hasAttachment && (
                <div className="p-1 rounded-full bg-slate-100 dark:bg-zinc-800">
                  <Paperclip className="h-3 w-3 text-slate-500 dark:text-zinc-500" />
                </div>
              )}

              {/* Labels */}
              {labels.length > 0 && (
                <div className="flex gap-1">
                  {labels.slice(0, 3).map((label) => (
                    <span
                      key={label}
                      className={cn(
                        'h-2 w-2 rounded-full',
                        getLabelColorClass(label)
                      )}
                    />
                  ))}
                  {labels.length > 3 && (
                    <span className="text-xs text-slate-400 dark:text-zinc-600">
                      +{labels.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
