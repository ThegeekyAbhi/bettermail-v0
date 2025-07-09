import { cn } from '@/lib/utils';
import { Star, Paperclip, Flag, Tag, User } from 'lucide-react';
import { useState } from 'react';
import { themeColors, cardStyles } from '@/lib/theme-constants';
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
        `flex py-2 sm:py-3 items-center justify-center px-3 sm:px-4 border-b ${themeColors.border.secondary} ${themeColors.hover.primary} cursor-pointer group transition-all duration-200`,
        !isRead &&
          `${themeColors.background.muted} border-b ${themeColors.border.primary}`,
        isHighAttention && `ring-1 ring-blue-200 dark:ring-blue-900/50`
      )}
    >
      <button
        onClick={toggleStar}
        className="flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity duration-200 hover:scale-110 p-1 mr-2"
        aria-label={starred ? 'Unstar email' : 'Star email'}
      >
        <Star
          className={cn(
            'h-4 w-4 transition-colors duration-200',
            starred
              ? 'text-yellow-400 fill-yellow-400'
              : `${themeColors.text.subtle} hover:${themeColors.text.muted}`
          )}
        />
      </button>
      {/* User Icon */}
      <div className="flex items-center mr-3">
        <div
          className={`h-7 w-7 rounded-full ${themeColors.background.elevated} flex items-center justify-center ${themeColors.text.secondary} text-xs font-medium border ${themeColors.border.secondary}`}
        >
          {from?.name?.charAt(0)?.toUpperCase() ||
            from?.email?.charAt(0)?.toUpperCase() ||
            'U'}
        </div>
      </div>

      <div className="min-w-0 flex-grow">
        <div className="flex items-center gap-2 mb-1">
          <span
            className={cn(
              'text-sm font-medium truncate flex-1',
              isRead ? themeColors.text.secondary : themeColors.text.primary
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

          <span
            className={`text-xs ${themeColors.text.subtle} flex-shrink-0 hidden sm:block`}
          >
            {time}
          </span>
        </div>

        <h4
          className={cn(
            'text-sm truncate mb-1 leading-relaxed',
            isRead
              ? themeColors.text.muted
              : `${themeColors.text.secondary} font-medium`
          )}
        >
          {subject}
        </h4>

        <div className="flex items-center gap-2">
          <p
            className={`text-xs ${themeColors.text.subtle} truncate flex-grow leading-relaxed`}
          >
            {preview}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            {hasAttachment && (
              <Paperclip className={`h-3 w-3 ${themeColors.text.subtle}`} />
            )}

            {labels.length > 0 && (
              <div className="flex gap-1">
                {labels.map((label) => (
                  <span
                    key={label}
                    className={`h-2 w-2 rounded-full ${getLabelColorClass(
                      label
                    )}`}
                  />
                ))}
              </div>
            )}

            {!isRead && (
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            )}

            {/* Mobile: Show time on smaller screens */}
            <span className={`text-xs ${themeColors.text.subtle} sm:hidden`}>
              {new Date(time).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
