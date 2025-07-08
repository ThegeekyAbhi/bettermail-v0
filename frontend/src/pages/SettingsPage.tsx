import { useState } from 'react';
import { ArrowLeft, User, Mail, Shield, Bell, Palette } from 'lucide-react';
import { ProfileTab } from '@/components/dashboard/settings/ProfileTab';
import { AccountsTab } from '@/components/dashboard/settings/AccountsTab';
import { SecurityTab } from '@/components/dashboard/settings/SecurityTab';
import { NotificationsTab } from '@/components/dashboard/settings/NotificationsTab';
import { AppearanceTab } from '@/components/dashboard/settings/AppearanceTab';

interface SettingsPageProps {
  onBack: () => void;
}

export function SettingsPage({ onBack }: SettingsPageProps) {
  const [activeTab, setActiveTab] = useState<
    'profile' | 'accounts' | 'security' | 'notifications' | 'appearance'
  >('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'accounts', label: 'Email Accounts', icon: Mail },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div className="flex flex-col h-full bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
      {/* Header */}
      <div className="p-4 border-b dark:border-zinc-800/50 border-slate-200/60 flex items-center gap-4 backdrop-blur-sm">
        <button
          onClick={onBack}
          className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="text-xl font-semibold dark:text-zinc-100 text-slate-900">
          Settings
        </h1>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r dark:border-zinc-800/50 border-slate-200/60 p-4 overflow-y-auto">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'dark:bg-zinc-800/60 dark:text-zinc-100 bg-white text-slate-900 shadow-sm border dark:border-zinc-700/30 border-slate-200/60'
                    : 'dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-800/30 text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'profile' && <ProfileTab />}
          {activeTab === 'accounts' && <AccountsTab />}
          {activeTab === 'security' && <SecurityTab />}
          {activeTab === 'notifications' && <NotificationsTab />}
          {activeTab === 'appearance' && <AppearanceTab />}
        </div>
      </div>
    </div>
  );
}
