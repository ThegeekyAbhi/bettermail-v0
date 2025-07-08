import { Shield, Key, Smartphone } from 'lucide-react';

export function SecurityTab() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="dark:bg-zinc-900/30 bg-white p-6 rounded-xl border dark:border-zinc-800/50 border-slate-200/60 shadow-sm">
        <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-6">
          Security Settings
        </h2>

        <div className="space-y-6">
          <div className="p-4 border dark:border-zinc-700/30 border-slate-200/60 rounded-lg">
            <div className="flex items-start gap-4">
              <div className="p-2 dark:bg-zinc-800/50 bg-slate-100 rounded-lg">
                <Key className="h-5 w-5 dark:text-zinc-400 text-slate-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-1">
                  Password
                </h3>
                <p className="text-sm dark:text-zinc-400 text-slate-600 mb-3">
                  Last changed 3 months ago
                </p>
                <button className="px-4 py-2 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60 dark:text-zinc-300 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-all duration-200 text-sm font-medium">
                  Change Password
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border dark:border-zinc-700/30 border-slate-200/60 rounded-lg">
            <div className="flex items-start gap-4">
              <div className="p-2 dark:bg-zinc-800/50 bg-slate-100 rounded-lg">
                <Smartphone className="h-5 w-5 dark:text-zinc-400 text-slate-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium dark:text-zinc-200 text-slate-800">
                    Two-Factor Authentication
                  </h3>
                  <span className="text-xs px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full">
                    Disabled
                  </span>
                </div>
                <p className="text-sm dark:text-zinc-400 text-slate-600 mb-3">
                  Add an extra layer of security to your account
                </p>
                <button className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-all duration-200 text-sm font-medium">
                  Enable 2FA
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border dark:border-zinc-700/30 border-slate-200/60 rounded-lg">
            <div className="flex items-start gap-4">
              <div className="p-2 dark:bg-zinc-800/50 bg-slate-100 rounded-lg">
                <Shield className="h-5 w-5 dark:text-zinc-400 text-slate-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-3">
                  Active Sessions
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 dark:bg-zinc-800/30 bg-slate-50 rounded-lg">
                    <div>
                      <div className="font-medium text-sm dark:text-zinc-200 text-slate-800">
                        Current Session
                      </div>
                      <div className="text-xs dark:text-zinc-400 text-slate-600">
                        Windows • Chrome • {new Date().toLocaleDateString()}
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                      Active
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
