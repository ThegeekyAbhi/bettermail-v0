'use client';
import { cn } from '@/lib/utils';
import { BentoGrid, BentoGridItem } from '../ui/bento-grid';
import {
  InboxIcon,
  BrainCircuitIcon,
  MapIcon,
  ZapIcon,
  SparklesIcon,
  RocketIcon,
} from 'lucide-react';

// Aliases for consistent naming throughout the file
const IconInbox = InboxIcon;
const IconBrain = BrainCircuitIcon;
const IconMap = MapIcon;
const IconBolt = ZapIcon;
const IconSparkles = SparklesIcon;
const IconRocket = RocketIcon;
import { motion } from 'motion/react';
import { useState } from 'react';

export default function FeaturesSection() {
  return (
    <BentoGrid className="mt-16 z-[100] mx-auto md:auto-rows-[25rem]">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          className={cn('[&>p:text-lg] min-h-[400px] ', item.className)}
          icon={item.icon}
        />
      ))}
    </BentoGrid>
  );
}

// Unified Communication - Multi-Account Inbox
const UnifiedInboxSkeleton = () => {
  const accounts = [
    { name: 'Gmail', color: 'from-red-500 to-pink-500', count: 12 },
    { name: 'Outlook', color: 'from-blue-500 to-indigo-500', count: 8 },
    { name: 'Yahoo', color: 'from-purple-500 to-violet-500', count: 3 },
  ];

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-xs max-w-xs h-full min-h-[6rem] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col space-y-3 p-4 mx-auto"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          Unified Inbox
        </h3>
        <span className="text-xs text-blue-500 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded-full">
          23 new
        </span>
      </div>

      {accounts.map((account, i) => (
        <motion.div
          key={account.name}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.02, x: 5 }}
          className="flex items-center space-x-3 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.1] cursor-pointer"
        >
          <div
            className={`h-3 w-3 rounded-full bg-gradient-to-r ${account.color}`}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {account.name}
              </span>
              <span className="text-xs text-neutral-500 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-full">
                {account.count}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

// AI Email Summarization
const AISummarizationSkeleton = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[6rem] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col space-y-3 p-4"
    >
      {/* Long email preview */}
      <div className="bg-white dark:bg-black border border-neutral-200 dark:border-white/[0.1] rounded-lg p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-500">
            Long Thread (47 messages)
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs bg-gradient-to-r from-blue-500 to-purple-500 text-white px-2 py-1 rounded-full"
          >
            ✨ AI Summary
          </motion.button>
        </div>

        {/* Email lines */}
        <div className="space-y-1">
          {[100, 85, 92, 78, 65].map((width, i) => (
            <motion.div
              key={i}
              initial={{ width: 0 }}
              animate={{ width: `${width}%` }}
              transition={{ delay: i * 0.1 }}
              className="h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* AI Summary appears */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3"
      >
        <div className="flex items-center space-x-2 mb-2">
          <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-xs font-medium text-blue-700 dark:text-blue-300">
            AI Summary
          </span>
        </div>
        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Project deadline moved to next Friday. Team needs to focus on testing
          phase. Client approved designs but wants minor color adjustments.
        </p>
      </motion.div>
    </motion.div>
  );
};

// Smart Replies & Classification
const SmartRepliesSkeleton = () => {
  const replies = [
    { text: 'Thanks for the update!', tone: 'professional', color: 'blue' },
    { text: 'Sounds good to me 👍', tone: 'casual', color: 'green' },
    {
      text: 'Let me check and get back to you',
      tone: 'formal',
      color: 'purple',
    },
  ];

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[6rem] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col space-y-3 p-4"
    >
      <div className="bg-white dark:bg-black border border-neutral-200 dark:border-white/[0.1] rounded-lg p-3">
        <div className="flex items-center space-x-2 mb-2">
          <div className="h-6 w-6 bg-gradient-to-r from-orange-400 to-red-400 rounded-full" />
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            John Doe
          </span>
          <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 px-2 py-1 rounded-full">
            Urgent
          </span>
        </div>
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Hey, can you review the proposal and let me know your thoughts by
          tomorrow?
        </p>
      </div>

      <div className="space-y-2">
        <span className="text-xs text-neutral-500 flex items-center">
          <IconSparkles className="h-3 w-3 mr-1" />
          Smart Replies
        </span>

        {replies.map((reply, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full text-left p-2 rounded-lg border text-xs transition-all ${
              reply.color === 'blue'
                ? 'border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800'
                : reply.color === 'green'
                ? 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800'
                : 'border-purple-200 bg-purple-50 dark:bg-purple-900/20 dark:border-purple-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-neutral-700 dark:text-neutral-300">
                {reply.text}
              </span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  reply.color === 'blue'
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40'
                    : reply.color === 'green'
                    ? 'bg-green-100 text-green-600 dark:bg-green-900/40'
                    : 'bg-purple-100 text-purple-600 dark:bg-purple-900/40'
                }`}
              >
                {reply.tone}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

// Command Palette & Shortcuts
const CommandPaletteSkeleton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const commands = [
    { icon: '📧', text: 'Compose new email', shortcut: '⌘N' },
    { icon: '🗂️', text: 'Archive selected', shortcut: '⌘A' },
    { icon: '⭐', text: 'Mark as important', shortcut: '⌘I' },
    { icon: '🔍', text: 'Search emails', shortcut: '⌘F' },
  ];

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      onHoverStart={() => setIsOpen(true)}
      onHoverEnd={() => setIsOpen(false)}
      className="flex flex-1 w-full h-full min-h-[6rem] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col items-center justify-center p-4 relative"
    >
      {/* Keyboard shortcut hint */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isOpen ? 0 : 1 }}
        className="flex items-center space-x-2 text-neutral-500"
      >
        <span className="text-xs">Press</span>
        <kbd className="px-2 py-1 text-xs bg-neutral-200 dark:bg-neutral-800 rounded border">
          ⌘K
        </kbd>
        <span className="text-xs">to open command palette</span>
      </motion.div>

      {/* Command palette */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          scale: isOpen ? 1 : 0.9,
          y: isOpen ? 0 : 20,
        }}
        transition={{ duration: 0.2 }}
        className="absolute inset-x-4 top-4 bg-white dark:bg-black border border-neutral-200 dark:border-white/[0.1] rounded-xl shadow-lg p-3 space-y-2"
      >
        <div className="flex items-center space-x-2 pb-2 border-b border-neutral-200 dark:border-white/[0.1]">
          <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
            Command Palette
          </span>
        </div>

        {commands.map((command, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <span className="text-sm">{command.icon}</span>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">
                {command.text}
              </span>
            </div>
            <kbd className="text-xs bg-neutral-100 dark:bg-neutral-800 px-1 py-0.5 rounded">
              {command.shortcut}
            </kbd>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

// Cross-Platform Integrations
const IntegrationsSkeleton = () => {
  const integrations = [
    { name: 'Slack', icon: '💬', color: 'from-green-400 to-blue-500' },
    { name: 'Notion', icon: '📝', color: 'from-gray-400 to-gray-600' },
    { name: 'Trello', icon: '📋', color: 'from-blue-400 to-purple-500' },
    { name: 'Calendar', icon: '📅', color: 'from-red-400 to-pink-500' },
  ];

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[6rem] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col space-y-3 p-4"
    >
      <div className="text-center mb-4">
        <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
          Connected Apps
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {integrations.map((integration, i) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="flex flex-col items-center p-3 rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-white/[0.1] cursor-pointer"
            >
              <div
                className={`h-8 w-8 rounded-lg bg-gradient-to-r ${integration.color} flex items-center justify-center mb-2`}
              >
                <span className="text-white text-sm">{integration.icon}</span>
              </div>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">
                {integration.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Connection animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center space-x-2"
      >
        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-xs text-green-600 dark:text-green-400">
          All systems connected
        </span>
      </motion.div>
    </motion.div>
  );
};

// Follow-up Detection
const FollowUpSkeleton = () => {
  const emails = [
    { from: 'Sarah Chen', time: '2 days ago', needsFollow: true },
    { from: 'Mike Johnson', time: '1 week ago', needsFollow: true },
    { from: 'Alex Smith', time: '3 days ago', needsFollow: false },
  ];

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[6rem] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col space-y-3 p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          Follow-up Required
        </h3>
        <span className="text-xs text-red-500 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded-full">
          2 pending
        </span>
      </div>

      {emails.map((email, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.02, x: 5 }}
          className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer ${
            email.needsFollow
              ? 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
              : 'border-neutral-200 bg-white dark:bg-black dark:border-white/[0.1]'
          }`}
        >
          <div className="flex items-center space-x-3">
            <div
              className={`h-2 w-2 rounded-full ${
                email.needsFollow ? 'bg-red-500' : 'bg-green-500'
              }`}
            />
            <div>
              <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {email.from}
              </span>
              <p className="text-xs text-neutral-500">{email.time}</p>
            </div>
          </div>
          {email.needsFollow && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-xs bg-red-500 text-white px-2 py-1 rounded-full"
            >
              Reply
            </motion.button>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
};

const items = [
  {
    title: 'Unified Communication Hub',
    description: (
      <span className="text-sm">
        Manage all your email accounts in one smart inbox with unified threading
        and cross-platform integrations.
      </span>
    ),
    header: <UnifiedInboxSkeleton />,
    className: 'md:col-span-1',
    icon: <IconInbox className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: 'Command Palette & Shortcuts',
    description: (
      <span className="text-sm">
        Handle everything with keyboard shortcuts - like Spotlight for your
        inbox with lightning-fast actions.
      </span>
    ),
    header: <CommandPaletteSkeleton />,
    className: 'md:col-span-1',
    icon: <IconMap className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: 'AI Email Summarization',
    description: (
      <span className="text-sm">
        Instantly generate TL;DR summaries for long threads and newsletters with
        one click.
      </span>
    ),
    header: <AISummarizationSkeleton />,
    className: 'md:col-span-1',
    icon: <IconBrain className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: 'Smart Replies & Classification',
    description: (
      <span className="text-sm">
        AI suggests contextual responses and automatically labels emails by
        priority and category.
      </span>
    ),
    header: <SmartRepliesSkeleton />,
    className: 'md:col-span-1',
    icon: <IconSparkles className="h-4 w-4 text-neutral-500" />,
  },

  {
    title: 'Cross-Platform Integrations',
    description: (
      <span className="text-sm">
        Connect with Slack, Notion, Trello, and Google Calendar. Send emails as
        messages, create tasks from emails.
      </span>
    ),
    header: <IntegrationsSkeleton />,
    className: 'md:col-span-1',
    icon: <IconRocket className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: 'Follow-Up Detection',
    description: (
      <span className="text-sm">
        Never drop the ball again. AI detects emails that need responses and
        reminds you at the perfect time.
      </span>
    ),
    header: <FollowUpSkeleton />,
    className: 'md:col-span-1',
    icon: <IconBolt className="h-4 w-4 text-neutral-500" />,
  },
];
