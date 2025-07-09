import { useState } from 'react';
import { ArrowLeft, User, Mail, Shield, Bell, Palette } from 'lucide-react';
import { ProfileTab } from '@/components/dashboard/settings/ProfileTab';
import { AccountsTab } from '@/components/dashboard/settings/AccountsTab';
import { SecurityTab } from '@/components/dashboard/settings/SecurityTab';
import { NotificationsTab } from '@/components/dashboard/settings/NotificationsTab';
import { AppearanceTab } from '@/components/dashboard/settings/AppearanceTab';
import { themeColors, buttonVariants } from '@/lib/theme-constants';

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
    <div className={`flex flex-col h-full ${themeColors.background.primary}`}>
      {/* Header */}
      <div
        className={`p-4 border-b ${themeColors.border.primary} flex items-center gap-4 backdrop-blur-sm`}
      >
        <button
          onClick={onBack}
          className={`p-2 rounded-lg ${themeColors.hover.primary} ${themeColors.text.muted} ${themeColors.hover.text} transition-all duration-200 touch-target-sm`}
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className={`text-xl font-semibold ${themeColors.text.primary}`}>
          Settings
        </h1>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`w-64 border-r ${themeColors.border.primary} p-4 flex-shrink-0`}
        >
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === tab.id
                    ? `${themeColors.background.elevated} ${themeColors.text.primary} shadow-sm border ${themeColors.border.primary}`
                    : `${themeColors.text.muted} ${themeColors.hover.primary} ${themeColors.hover.text}`
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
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
