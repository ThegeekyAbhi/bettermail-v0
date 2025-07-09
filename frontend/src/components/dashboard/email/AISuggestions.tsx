import { useEffect } from 'react';
import { Sparkles, Loader2, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useReplyGeneration } from '@/hooks/use-ai';
import { cn } from '@/lib/utils';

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

  return (
    <div className="space-y-4">
      {isGenerating ? (
        <div className="flex items-center justify-center py-8">
          <div className="flex flex-col items-center gap-3 text-slate-600 dark:text-zinc-400">
            <div className="relative">
              <Sparkles className="h-6 w-6 animate-pulse text-blue-500" />
              <div className="absolute inset-0 h-6 w-6 animate-ping">
                <Sparkles className="h-full w-full text-blue-500 opacity-20" />
              </div>
            </div>
            <span className="text-sm font-medium">Generating smart replies...</span>
            <div className="w-32 h-1 bg-slate-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse rounded-full"></div>
            </div>
          </div>
        </div>
      ) : error ? (
        <div className="text-center py-8">
          <AlertCircle className="h-8 w-8 mx-auto mb-3 text-red-500" />
          <p className="text-sm text-red-600 dark:text-red-400 mb-4">
            Failed to generate suggestions.
          </p>
          <button
            onClick={handleRegenerate}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      ) : suggestions.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <h3 className="font-medium text-slate-800 dark:text-zinc-200">
                AI Suggestions Ready
              </h3>
            </div>
            <button
              onClick={handleRegenerate}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-colors"
            >
              <RefreshCw className="h-3 w-3" />
              Regenerate
            </button>
          </div>
          
          <div className="grid gap-2">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                onClick={() => onSuggestionClick(suggestion)}
                className="group relative p-4 border rounded-xl cursor-pointer transition-all duration-200 dark:border-zinc-700/50 border-slate-300/60 hover:shadow-md dark:hover:shadow-zinc-900/20 hover:shadow-slate-900/5 dark:hover:bg-zinc-800/30 hover:bg-slate-50 hover:border-blue-300 dark:hover:border-blue-600/50"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-medium">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300 group-hover:text-slate-900 dark:group-hover:text-zinc-100 transition-colors">
                      {suggestion}
                    </p>
                  </div>
                </div>
                
                {/* Hover indicator */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                
                {/* Click hint */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                    Click to use
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-slate-600 dark:text-zinc-400">
          <Sparkles className="h-8 w-8 mx-auto mb-3 text-slate-400 dark:text-zinc-600" />
          <p className="text-sm">No suggestions available</p>
        </div>
      )}
    </div>
  );
}
