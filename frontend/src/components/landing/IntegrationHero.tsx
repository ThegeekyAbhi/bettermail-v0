// components/IntegrationPanel.tsx
'use client';
import { Slack, SendHorizonal, Settings2 } from 'lucide-react';
// import Image from 'next/image';
import { MagicCard } from '@/components/magicui/magic-card';

export default function IntegrationPanel() {
  return (
    <div className="w-full max-w-md mx-auto">
      <MagicCard
        className="p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-0 rounded-2xl"
        gradientFrom="#8b5cf6"
        gradientTo="#ec4899"
        gradientOpacity={0.08}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 bg-fuchsia-500/20 rounded-lg">
            <Settings2 className="w-4 h-4 text-fuchsia-600 dark:text-fuchsia-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Seamless Integrations
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Connect with tools you already use.
            </p>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li className="flex items-center gap-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg"
              alt="Telegram"
              width={16}
              height={16}
            />
            Telegram Bot Alerts
          </li>
          <li className="flex items-center gap-2">
            <img
              src="https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg"
              alt="Slack"
              width={16}
              height={16}
            />
            Slack Integration
          </li>
          <li className="flex items-center gap-2">
            <SendHorizonal className="w-4 h-4 text-sky-500" /> Webhook support
            for custom tools
          </li>
        </ul>
      </MagicCard>
    </div>
  );
}
