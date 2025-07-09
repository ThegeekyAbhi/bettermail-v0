'use client';
import React, { useState, useEffect, useRef } from 'react';
import { animate } from 'framer-motion';
import { motion } from 'framer-motion';
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholders-and-vanish-input';
import { cn } from '@/lib/utils';

// --- Type Definition ---
interface Email {
  id: number;
  sender: string;
  time: string;
  content: string;
  avatar: string;
  color: string;
  status?: 'sending' | 'sent';
}

// --- Simulated Async Functions ---
const allPossibleReplies = [
  "Thanks, I'll review and get back to you by EOD",
  'This looks comprehensive - no changes needed from my side',
  'Could you clarify the Q3 projections?',
  "Let's schedule a meeting to discuss this further",
  "I'll need more context to provide meaningful feedback",
  'Can we push the deadline to next Tuesday?',
];
const fetchSuggestedReplies = (): Promise<string[]> =>
  new Promise((resolve) =>
    setTimeout(
      () => resolve([...allPossibleReplies].sort(() => 0.5 - Math.random())),
      800
    )
  );

const sendEmail = (): Promise<{ success: boolean }> =>
  new Promise((resolve) => setTimeout(() => resolve({ success: true }), 600));

// --- Initial Data ---
const initialEmailThread: Email[] = [
  {
    id: 1,
    sender: 'Sarah Johnson',
    time: '10:24 AM',
    content:
      'Hi team, the Q3 performance report is ready. Please review sections 3 and 4 by EOD Friday. Let me know if you need additional data.',
    avatar: 'SJ',
    color: 'from-blue-500 to-emerald-500',
    status: 'sent',
  },
  {
    id: 2,
    sender: 'You',
    time: '10:45 AM',
    content: "Thanks Sarah, I'll prioritize this today.",
    avatar: 'Y',
    color: 'from-slate-600 to-slate-800',
    status: 'sent',
  },
];

// --- MAIN COMPONENT ---
const AIEmailAssistant = () => {
  const [emailThread, setEmailThread] = useState<Email[]>(initialEmailThread);
  const [suggestedReplies, setSuggestedReplies] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [activeReply, setActiveReply] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);

  // Load initial suggestions
  useEffect(() => {
    handleRegenerateSuggestions();
  }, []);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [emailThread]);

  const handleAddNewReply = async (content: string, index?: number) => {
    if (!content.trim() || isProcessing) return;
    const newId = Date.now();

    if (index !== undefined) setActiveReply(index);

    setIsSending(true);
    setEmailThread((prev) => [
      ...prev,
      {
        id: newId,
        sender: 'You',
        time: 'Just now',
        content,
        avatar: 'Y',
        color: 'from-slate-600 to-slate-800',
        status: 'sending',
      },
    ]);

    if (content === message) setMessage('');

    await sendEmail();

    setEmailThread((prev) =>
      prev.map((email) =>
        email.id === newId
          ? {
              ...email,
              status: 'sent',
              time: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : email
      )
    );

    setIsSending(false);
    setActiveReply(null);
    await handleRegenerateSuggestions();
  };

  const handleRegenerateSuggestions = async () => {
    setIsGenerating(true);
    const newSuggestions = await fetchSuggestedReplies();
    setSuggestedReplies(newSuggestions);
    setIsGenerating(false);
  };

  const isProcessing = isSending || isGenerating;

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-slate-800/50 border-b border-slate-700/50 p-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              BetterMail AI Assistant
            </h1>
            <p className="text-slate-400 mt-1">
              Intelligent email responses at your fingertips
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-emerald-400 text-sm">AI Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          {/* Conversation Panel */}
          <div className="lg:col-span-2 bg-slate-900/30 rounded-xl border border-slate-800/50 overflow-hidden">
            <div className="p-4 border-b border-slate-800/50">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-blue-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Conversation
              </h2>
            </div>

            <div
              ref={containerRef}
              className="p-4 h-[480px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900"
            >
              <div className="space-y-6">
                {emailThread.map((email, index) => (
                  <EmailMessage
                    key={email.id}
                    email={email}
                    isLast={index === emailThread.length - 1}
                    ref={
                      index === emailThread.length - 1 ? lastMessageRef : null
                    }
                  />
                ))}

                {isSending && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 bg-gradient-to-br from-slate-600 to-slate-800 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      Y
                    </div>
                    <div>
                      <div className="flex items-baseline">
                        <span className="font-medium text-slate-200">You</span>
                        <span className="ml-2 text-xs text-slate-400">
                          Sending...
                        </span>
                      </div>
                      <div className="mt-3 flex space-x-1.5">
                        <div
                          className="h-2 w-2 bg-slate-500 rounded-full animate-bounce"
                          style={{ animationDelay: '0ms' }}
                        />
                        <div
                          className="h-2 w-2 bg-slate-500 rounded-full animate-bounce"
                          style={{ animationDelay: '200ms' }}
                        />
                        <div
                          className="h-2 w-2 bg-slate-500 rounded-full animate-bounce"
                          style={{ animationDelay: '400ms' }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Compose Area */}
            <div className="p-4 border-t border-slate-800/50 bg-slate-900/20">
              <PlaceholdersAndVanishInput
                placeholders={[
                  'Type your reply...',
                  'Or select an AI suggestion',
                  'What would you like to say?',
                ]}
                onChange={(e) => setMessage(e.target.value)}
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddNewReply(message);
                }}
              />

              <div className="flex justify-between items-center mt-4">
                <button
                  type="button"
                  onClick={() => handleAddNewReply(message)}
                  disabled={!message.trim() || isProcessing}
                  className={cn(
                    'px-4 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-all',
                    !message.trim() || isProcessing
                      ? 'bg-slate-800/50 text-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-blue-500/20'
                  )}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                  {isSending ? 'Sending...' : 'Send Reply'}
                </button>

                <button
                  onClick={handleRegenerateSuggestions}
                  disabled={isProcessing}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-300 text-sm transition-colors"
                >
                  <RefreshIcon />
                  Regenerate AI suggestions
                </button>
              </div>
            </div>
          </div>

          {/* AI Tools Panel */}
          <div className="flex flex-col gap-6">
            {/* Suggested Replies */}
            <div className="bg-slate-900/30 rounded-xl border border-slate-800/50 overflow-hidden">
              <div className="p-4 border-b border-slate-800/50 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-emerald-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M7 10h10" />
                    <path d="M7 14h10" />
                    <path d="M3 6h18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                  </svg>
                  AI Suggested Replies
                </h2>
                <span className="text-xs px-2 py-1 bg-emerald-900/30 text-emerald-300 rounded-full">
                  Context-aware
                </span>
              </div>

              <div className="p-4">
                {isGenerating ? (
                  <div className="space-y-3">
                    {Array(4)
                      .fill(0)
                      .map((_, i) => (
                        <div
                          key={i}
                          className="h-16 rounded-lg bg-gradient-to-r from-slate-800/50 to-slate-900/50 animate-pulse"
                        ></div>
                      ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3">
                    {suggestedReplies.map((reply, index) => (
                      <motion.button
                        key={index}
                        className={cn(
                          'group relative px-4 py-3 text-left rounded-lg border transition-all',
                          'hover:scale-[1.02] active:scale-[0.98]',
                          activeReply === index
                            ? 'border-blue-500 bg-gradient-to-r from-blue-900/20 to-blue-900/10 shadow-md shadow-blue-500/10'
                            : 'border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50'
                        )}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAddNewReply(reply, index)}
                        disabled={isProcessing}
                      >
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-blue-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <span className="relative z-10 text-slate-300">
                          {reply}
                        </span>
                        {activeReply === index && (
                          <div className="absolute top-3 right-3">
                            <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping"></div>
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-slate-900/30 rounded-xl border border-slate-800/50 overflow-hidden">
              <div className="p-4 border-b border-slate-800/50">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-purple-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2.5V5" />
                    <path d="M18 5a3 3 0 1 1-6 0" />
                    <path d="M8 8v8.5c0 .3 0 .5-.5.5s-.5-.2-.5-.5V8" />
                    <path d="M13 15.5V12c0-.3 0-.5.5-.5s.5.2.5.5v3.5c0 .3 0 .5.5.5s.5-.2.5-.5V11" />
                    <path d="M18 11v4.5c0 .3 0 .5-.5.5s-.5-.2-.5-.5V11" />
                    <path d="M3 4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4z" />
                  </svg>
                  AI Insights
                </h2>
              </div>

              <div className="p-4 grid grid-cols-2 gap-4">
                <InsightCard
                  title="Time Saved"
                  value={62}
                  description="Average per email"
                  color="from-blue-500 to-blue-600"
                />
                <InsightCard
                  title="Clarity Score"
                  value={94}
                  description="Improvement in communication"
                  color="from-emerald-500 to-emerald-600"
                />
                <InsightCard
                  title="Response Quality"
                  value={88}
                  description="Professionalism score"
                  color="from-purple-500 to-purple-600"
                />
                <InsightCard
                  title="AI Accuracy"
                  value={92}
                  description="Context understanding"
                  color="from-amber-500 to-amber-600"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS & UTILITIES ---

const EmailMessage = React.forwardRef<
  HTMLDivElement,
  { email: Email; isLast?: boolean }
>(({ email, isLast }, ref) => (
  <motion.div
    ref={ref}
    className={cn('flex items-start gap-4', isLast && 'pb-4')}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div
      className={`mt-1 bg-gradient-to-br ${email.color} w-9 h-9 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}
    >
      {email.avatar}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-baseline">
        <span className="font-medium text-slate-200">{email.sender}</span>
        <span className="ml-2 text-xs text-slate-500">
          {email.status === 'sending' ? (
            <span className="flex items-center gap-1 text-slate-400">
              <span className="h-2 w-2 rounded-full bg-slate-500 animate-pulse"></span>
              Sending...
            </span>
          ) : (
            email.time
          )}
        </span>
      </div>
      <p className="mt-2 text-slate-300/90 bg-slate-800/30 rounded-lg p-3">
        {email.content}
      </p>
    </div>
  </motion.div>
));

EmailMessage.displayName = 'EmailMessage';

const InsightCard = ({
  title,
  value,
  description,
  color,
}: {
  title: string;
  value: number;
  description: string;
  color: string;
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return (
    <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/50">
      <div className="text-sm text-slate-400 mb-1">{title}</div>
      <div
        className={cn(
          'text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r',
          color
        )}
      >
        {displayValue}%
      </div>
      <div className="relative h-1.5 w-full bg-slate-700/50 rounded-full overflow-hidden">
        <motion.div
          className={cn('absolute top-0 left-0 h-full bg-gradient-to-r', color)}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </div>
      <div className="text-xs text-slate-500 mt-2">{description}</div>
    </div>
  );
};

const RefreshIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
);

export default AIEmailAssistant;
