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
                'flex py-3 px-4 border-b border-slate-800 hover:bg-slate-900 cursor-pointer group',
                !isRead && 'bg-slate-900/50'
            )}
        >
            <div className="flex items-center mr-3">
                <button onClick={toggleStar} className="flex-shrink-0 opacity-70 group-hover:opacity-100">
                    <Star
                        className={cn(
                            'h-4 w-4',
                            starred
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-slate-500 dark:text-slate-500'
                        )}
                    />
                </button>
            </div>

            <div className="min-w-0 flex-grow">
                <div className="flex items-center gap-2 mb-1">
                    <span className={cn('text-sm font-medium',
                        isRead ? 'text-slate-300' : 'text-white')}>
                        {from?.name}
                    </span>
                    <span className="text-xs text-slate-500 ml-auto">
                        {time}
                    </span>
                </div>

                <h4 className={cn('text-sm truncate mb-1',
                    isRead ? 'text-slate-300' : 'text-white font-medium')}>
                    {subject}
                </h4>

                <div className="flex items-center gap-2">
                    <p className="text-xs text-slate-500 truncate flex-grow">
                        {preview}
                    </p>

                    <div className="flex items-center gap-2 shrink-0">
                        {hasAttachment && (
                            <Paperclip className="h-3 w-3 text-slate-500" />
                        )}

                        {labels.length > 0 && (
                            <div className="flex gap-1">
                                {labels.map((label) => (
                                    <span
                                        key={label}
                                        className={`h-2 w-2 rounded-full ${labelColors[label] || 'bg-slate-500'}`}
                                    />
                                ))}
                            </div>
                        )}

                        {!isRead && (
                            <span className="h-2 w-2 rounded-full bg-blue-500" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
