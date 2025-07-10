'use client';
import { Inbox, MailPlus, FolderOpen } from 'lucide-react';
import { MagicCard } from '@/components/magicui/magic-card';

export default function UnifiedInbox() {
  return (
    <div className="w-full max-w-md mx-auto">
      <MagicCard
        className="p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-0 rounded-2xl"
        gradientFrom="#0ea5e9"
        gradientTo="#6366f1"
        gradientOpacity={0.08}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 bg-cyan-500/20 rounded-lg">
            <Inbox className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Unified Smart Inbox
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Manage all your emails from one place — beautifully organized.
            </p>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li className="flex items-center gap-2">
            <MailPlus className="w-4 h-4 text-blue-500" /> Smart merging of
            personal, work & subscriptions
          </li>
          <li className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-indigo-500" /> AI-categorized
            folders for focused productivity
          </li>
          <li className="flex items-center gap-2">
            <Inbox className="w-4 h-4 text-green-500" /> Unified search across
            all inboxes
          </li>
        </ul>
      </MagicCard>
    </div>
  );
}
