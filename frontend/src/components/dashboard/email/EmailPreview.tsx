import { cn } from '@/lib/utils';
import { Star, Paperclip } from 'lucide-react';
import { useState } from 'react';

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

    return (
        <div
            onClick={onClick}
            className={cn(
                'flex py-4 px-4 border-b dark:border-zinc-800/30 border-slate-200/40 dark:hover:bg-zinc-900/40 hover:bg-slate-100/60 cursor-pointer group transition-all duration-200',
                !isRead && 'dark:bg-zinc-900/20 dark:border-zinc-700/40 bg-slate-100/40 border-slate-300/40'
            )}
        >
            <div className="flex items-center mr-3">
                <button
                    onClick={toggleStar}
                    className="flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity duration-200 hover:scale-110"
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
            </div>

            <div className="min-w-0 flex-grow">
                <div className="flex items-center gap-2 mb-1.5">
                    <span className={cn('text-sm font-medium truncate',
                        isRead ? 'dark:text-zinc-300 text-slate-600' : 'dark:text-zinc-100 text-slate-900')}>
                        {from?.name}
                    </span>
                    <span className="text-xs dark:text-zinc-500 text-slate-500 ml-auto flex-shrink-0">
                        {time}
                    </span>
                </div>

                <h4 className={cn('text-sm truncate mb-2 leading-relaxed',
                    isRead ? 'dark:text-zinc-400 text-slate-500' : 'dark:text-zinc-200 text-slate-800 font-medium')}>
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
                                        className={`h-2 w-2 rounded-full ${labelColors[label] || 'dark:bg-zinc-500 bg-slate-400'}`}
                                    />
                                ))}
                            </div>
                        )}

                        {!isRead && (
                            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
