import { useState } from 'react';
import { PenTool } from 'lucide-react';
import { ComposeEmailDialog } from '@/components/dashboard/email/ComposeEmailDialog';
import { cn } from '@/lib/utils';

interface FloatingComposeButtonProps {
  className?: string;
}

export function FloatingComposeButton({
  className,
}: FloatingComposeButtonProps) {
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsComposeOpen(true)}
        className={cn(
          'fixed bottom-6 right-20 z-40 group',
          'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400',
          'text-white rounded-full p-4 shadow-lg hover:shadow-xl',
          'transition-all duration-300 ease-in-out',
          'transform hover:scale-105 active:scale-95',
          'border border-blue-400/20',
          'focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-transparent',
          'sm:bottom-6 sm:right-20 bottom-4 right-4 sm:p-4 p-3',
          className
        )}
        title="Compose New Email"
        aria-label="Compose New Email"
      >
        <div className="relative">
          <PenTool className="sm:h-6 sm:w-6 h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          Compose Email
          <div className="absolute top-full right-4 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900"></div>
        </div>
      </button>

      {/* Compose Dialog */}
      <ComposeEmailDialog
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
      />
    </>
  );
}
