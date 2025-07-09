import { useEffect } from 'react';
import { Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { useReplyGeneration } from '@/hooks/use-ai';

interface AISuggestionsProps {
  emailId: string;
  onSuggestionClick: (suggestion: string) => void;
}

export function AISuggestions({
  emailId,
  onSuggestionClick,
}: AISuggestionsProps) {
  const { generateReplies, suggestions, isGenerating, error } =
    useReplyGeneration(emailId);

  // Auto-generate suggestions when component mounts
  useEffect(() => {
    generateReplies(emailId);
  }, [emailId]);

  const handleRegenerate = () => {
    generateReplies(emailId);
  };

  if (isGenerating) {
    return (
      <div className="flex items-center gap-2 py-2">
        <Sparkles className="h-4 w-4 text-blue-500 animate-pulse" />
        <span className="text-sm text-slate-600 dark:text-zinc-400">
          Generating smart replies...
        </span>
        <div className="flex-1 h-0.5 bg-slate-200 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 animate-pulse w-2/3 rounded-full"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 py-2">
        <AlertCircle className="h-4 w-4 text-red-500" />
        <span className="text-sm text-red-600 dark:text-red-400">
          Failed to generate suggestions
        </span>
        <button
          onClick={handleRegenerate}
          className="text-xs text-red-600 dark:text-red-400 hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return null; // Don't show anything if no suggestions
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-blue-500" />
          <span className="text-xs font-medium text-slate-600 dark:text-zinc-400">
            Smart replies
          </span>
        </div>
        <button
          onClick={handleRegenerate}
          className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-300 transition-colors"
        >
          <RefreshCw className="h-3 w-3" />
          Regenerate
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(suggestion)}
            className="inline-block px-3 py-1.5 text-xs bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 rounded-full border border-slate-200 dark:border-zinc-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 hover:shadow-sm"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
