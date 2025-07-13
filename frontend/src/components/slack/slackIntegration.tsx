'use client';

import { useState, useEffect } from 'react';
import {
  X,
  Loader2,
  Slack,
  Check,
  Trash2,
  Plus,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';

interface SlackAccount {
  slack_team_id: string;
  slack_team_name: string;
  slack_bot_user_id: string;
  slack_user_id: string;
  created_at: string;
}

interface SlackIntegrationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  existingAccounts?: SlackAccount[];
}

export function SlackIntegrationDialog({
  isOpen,
  onClose,
  onSuccess,
  existingAccounts = [],
}: SlackIntegrationDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [accounts, setAccounts] = useState<SlackAccount[]>(existingAccounts);

  useEffect(() => {
    if (!isOpen) return;
    (async () => {
      try {
        const baseUrl =
          process.env.NODE_ENV !== 'development'
            ? 'https://betbetterbackend.vercel.app'
            : 'http://localhost:3000';
        const res = await fetch(`${baseUrl}/api/slack/accounts`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
          },
        });
        if (!res.ok) throw new Error('Failed to fetch Slack accounts');
        const data = await res.json();
        // If response is a single account object, wrap in array
        if (data.success && data.slack_team_id && data.SlackName) {
          setAccounts([
            {
              slack_team_id: data.slack_team_id,
              slack_team_name: data.SlackName,
              slack_bot_user_id: '',
              slack_user_id: '',
              created_at: '',
            },
          ]);
        } else if (data.success && Array.isArray(data.accounts)) {
          setAccounts(data.accounts);
        } else {
          setAccounts([]);
        }
      } catch (err) {
        console.error('Error fetching Slack accounts:', err);
        setAccounts([]);
      }
    })();
  }, [isOpen]);

  const handleSlackConnect = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/slack/oauth-url', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
        },
      });

      console.log('Received response from Slack OAuth URL endpoint:', res);

      if (!res.ok) throw new Error('Failed to get Slack URL');

      const { url } = await res.json();
      console.log('Redirecting to Slack OAuth:', url);
      window.location.href = url;
    } catch (err) {
      console.error(err);
      toast.error('Failed to start Slack integration');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnect = async (teamId: string) => {
    try {
      const baseUrl =
        process.env.NODE_ENV === 'development'
          ? 'https://betbetterbackend.vercel.app'
          : 'http://localhost:3000';
      const res = await fetch(`${baseUrl}/api/slack/disconnect/${teamId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
        },
      });

      if (!res.ok) throw new Error('Failed to disconnect');

      setAccounts(accounts.filter((acc) => acc.slack_team_id !== teamId));
      toast.success('Slack workspace disconnected successfully');
      onSuccess?.();
    } catch (err) {
      console.error(err);
      toast.error('Failed to disconnect Slack workspace');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border dark:border-zinc-800/50 border-slate-200/60 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b dark:border-zinc-800/50 border-slate-200/60">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#4A154B]/10 dark:bg-[#E01E5A]/10 rounded-lg">
                <Slack className="h-5 w-5 text-[#4A154B] dark:text-[#E01E5A]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900">
                  Slack Integration
                </h2>
                <p className="text-sm text-slate-600 dark:text-zinc-400">
                  Manage your Slack workspace connections
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg dark:hover:bg-zinc-800/60 hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5 dark:text-zinc-400 text-slate-600" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Description */}
            <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800/50">
              <div className="p-1 bg-blue-100 dark:bg-blue-900/50 rounded-full">
                <AlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
                  What you'll get
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                  Receive email notifications, replies, and AI summaries
                  directly in your Slack channels.
                </p>
              </div>
            </div>

            {/* Connected Accounts */}
            {accounts.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                  Connected Workspaces
                </h3>
                <div className="space-y-3">
                  {accounts.map((account) => (
                    <div
                      key={account.slack_team_id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg border border-gray-200 dark:border-zinc-700/50 group hover:bg-gray-100 dark:hover:bg-zinc-800/70 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="p-2 bg-[#4A154B]/10 dark:bg-[#E01E5A]/10 rounded-md">
                            <Slack className="h-4 w-4 text-[#4A154B] dark:text-[#E01E5A]" />
                          </div>
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-zinc-800" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                            {account.slack_team_name}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-zinc-400">
                            Workspace ID: {account.slack_team_id}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/30 rounded-full">
                          <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                          <span className="text-xs text-green-700 dark:text-green-400 font-medium">
                            Active
                          </span>
                        </div>
                        <button
                          onClick={() =>
                            handleDisconnect(account.slack_team_id)
                          }
                          className="p-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add New Connection */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                  {accounts.length > 0
                    ? 'Add Another Workspace'
                    : 'Get Started'}
                </h3>
              </div>
              <button
                disabled={isLoading}
                onClick={handleSlackConnect}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#4A154B] to-[#6B1E5A] hover:from-[#5A1B5B] hover:to-[#7A2A6A] text-white rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium w-full transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Connect Slack Workspace
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t dark:border-zinc-800/50 border-slate-200/60 bg-gray-50 dark:bg-zinc-800/30">
            <p className="text-xs text-slate-600 dark:text-zinc-400">
              🔒 We'll never post anything without your permission. All
              integrations are secure and can be revoked at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
