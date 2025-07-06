import { useState } from 'react';
import {
  ArrowLeft,
  User,
  Mail,
  Shield,
  Bell,
  Palette,
  Database,
  Key,
  Trash2,
  Save,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useImapAccounts, useDeleteImapAccount } from '@/hooks/use-emails';
import { userService, type UpdateProfileData } from '@/services/user.service';

interface SettingsPageProps {
  onBack: () => void;
}

export function SettingsPage({ onBack }: SettingsPageProps) {
  const { user, setUser } = useAuthStore();
  const { activeAccount, setActiveAccount } = useActiveAccount();
  const { data: imapAccounts, refetch } = useImapAccounts();
  const deleteAccountMutation = useDeleteImapAccount();

  const [activeTab, setActiveTab] = useState<
    'profile' | 'accounts' | 'security' | 'notifications' | 'appearance'
  >('profile');
  const [showPassword, setShowPassword] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: '',
  });

  const handleDeleteAccount = async (accountId: string) => {
    if (confirm('Are you sure you want to delete this email account?')) {
      try {
        await deleteAccountMutation.mutateAsync(accountId);
        if (activeAccount?.id === accountId) {
          setActiveAccount(imapAccounts?.[0] || null);
        }
        refetch();
      } catch (error) {
        console.error('Failed to delete account:', error);
      }
    }
  };

  const togglePasswordVisibility = (accountId: string) => {
    setShowPassword((prev) => ({
      ...prev,
      [accountId]: !prev[accountId],
    }));
  };

  const handleSaveProfile = async () => {
    if (!profileData.name.trim()) {
      setSaveMessage('Name is required');
      return;
    }

    setIsSaving(true);
    setSaveMessage('');

    try {
      const updatedUser = await userService.updateProfile({
        name: profileData.name.trim(),
      });

      // Update the user in the auth store
      setUser(updatedUser);
      setSaveMessage('Profile updated successfully!');

      // Clear the message after 3 seconds
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      console.error('Failed to update profile:', error);
      setSaveMessage('Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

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
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'dark:bg-zinc-800/60 dark:text-zinc-100 bg-white text-slate-900 shadow-sm'
                    : 'dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-800/30 text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'profile' && (
            <div className="max-w-2xl">
              <div className="dark:bg-zinc-900/30 bg-slate-100/40 p-6 rounded-lg border dark:border-zinc-800/50 border-slate-200/60">
                <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-4">
                  Profile Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium dark:text-zinc-300 text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) =>
                        setProfileData({ ...profileData, name: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-200 border-slate-300/60 bg-slate-100/60 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-zinc-300 text-slate-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileData.email}
                      disabled
                      className="w-full px-3 py-2 rounded-lg border dark:border-zinc-700/50 dark:bg-zinc-800/30 dark:text-zinc-400 border-slate-300/60 bg-slate-100/30 text-slate-600 opacity-60"
                    />
                    <p className="text-xs dark:text-zinc-500 text-slate-500 mt-1">
                      Email address cannot be changed
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium dark:text-zinc-300 text-slate-700 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={profileData.bio}
                      onChange={(e) =>
                        setProfileData({ ...profileData, bio: e.target.value })
                      }
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg border dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-200 border-slate-300/60 bg-slate-100/60 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      placeholder="Tell us about yourself..."
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={handleSaveProfile}
                      disabled={isSaving}
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-blue-400 disabled:to-blue-400 text-white rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-lg disabled:cursor-not-allowed"
                    >
                      <Save className="h-4 w-4" />
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>

                    {saveMessage && (
                      <p
                        className={`text-sm ${
                          saveMessage.includes('successfully')
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {saveMessage}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'accounts' && (
            <div className="max-w-4xl">
              <div className="dark:bg-zinc-900/30 bg-slate-100/40 p-6 rounded-lg border dark:border-zinc-800/50 border-slate-200/60">
                <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-4">
                  Connected Email Accounts
                </h2>

                <div className="space-y-4">
                  {imapAccounts?.map((account) => (
                    <div
                      key={account.id}
                      className="flex items-center justify-between p-4 dark:bg-zinc-800/30 bg-slate-100/60 rounded-lg border dark:border-zinc-700/30 border-slate-200/30"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center">
                          <Mail className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium dark:text-zinc-100 text-slate-900">
                            {account.account_mail}
                          </div>
                          <div className="text-sm dark:text-zinc-400 text-slate-600">
                            {account.imap_host}:{account.user_port} •{' '}
                            {account.tls ? 'TLS' : 'Plain'}
                          </div>
                          {activeAccount?.id === account.id && (
                            <div className="text-xs text-blue-500 font-medium">
                              Active Account
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setActiveAccount(account)}
                          className="px-3 py-1.5 text-sm dark:bg-zinc-700/60 dark:hover:bg-zinc-600/60 dark:text-zinc-300 bg-slate-200/60 hover:bg-slate-300/60 text-slate-700 rounded-md transition-all duration-200"
                        >
                          {activeAccount?.id === account.id ? 'Active' : 'Use'}
                        </button>
                        <button
                          onClick={() => handleDeleteAccount(account.id)}
                          className="p-2 dark:text-red-400 dark:hover:bg-red-900/20 text-red-600 hover:bg-red-100/60 rounded-md transition-all duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {!imapAccounts?.length && (
                    <div className="text-center py-8 dark:text-zinc-400 text-slate-600">
                      <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No email accounts connected</p>
                      <p className="text-sm mt-1">
                        Add an account to get started
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="max-w-2xl">
              <div className="dark:bg-zinc-900/30 bg-slate-100/40 p-6 rounded-lg border dark:border-zinc-800/50 border-slate-200/60">
                <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-4">
                  Security Settings
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-3">
                      Password
                    </h3>
                    <button className="px-4 py-2 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60 dark:text-zinc-300 bg-slate-200/60 hover:bg-slate-300/60 text-slate-700 rounded-lg transition-all duration-200 flex items-center gap-2 text-sm">
                      <Key className="h-4 w-4" />
                      Change Password
                    </button>
                  </div>

                  <div>
                    <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-3">
                      Two-Factor Authentication
                    </h3>
                    <div className="flex items-center justify-between p-3 dark:bg-zinc-800/30 bg-slate-100/60 rounded-lg">
                      <div>
                        <div className="font-medium text-sm dark:text-zinc-200 text-slate-800">
                          2FA Status
                        </div>
                        <div className="text-xs dark:text-zinc-400 text-slate-600">
                          Add an extra layer of security
                        </div>
                      </div>
                      <button className="px-3 py-1.5 text-sm bg-green-600 hover:bg-green-500 text-white rounded-md transition-all duration-200">
                        Enable
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-3">
                      Active Sessions
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 dark:bg-zinc-800/30 bg-slate-100/60 rounded-lg">
                        <div>
                          <div className="font-medium text-sm dark:text-zinc-200 text-slate-800">
                            Current Session
                          </div>
                          <div className="text-xs dark:text-zinc-400 text-slate-600">
                            Windows • Chrome • {new Date().toLocaleDateString()}
                          </div>
                        </div>
                        <div className="text-xs text-green-500 font-medium">
                          Active
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="max-w-2xl">
              <div className="dark:bg-zinc-900/30 bg-slate-100/40 p-6 rounded-lg border dark:border-zinc-800/50 border-slate-200/60">
                <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-4">
                  Notification Preferences
                </h2>

                <div className="space-y-4">
                  {[
                    {
                      label: 'New Email Notifications',
                      description: 'Get notified when you receive new emails',
                    },
                    {
                      label: 'Marketing Emails',
                      description:
                        'Receive updates about new features and improvements',
                    },
                    {
                      label: 'Security Alerts',
                      description: 'Important security notifications',
                    },
                    {
                      label: 'Daily Summary',
                      description: 'Daily summary of your email activity',
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 dark:bg-zinc-800/30 bg-slate-100/60 rounded-lg"
                    >
                      <div>
                        <div className="font-medium text-sm dark:text-zinc-200 text-slate-800">
                          {item.label}
                        </div>
                        <div className="text-xs dark:text-zinc-400 text-slate-600">
                          {item.description}
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          defaultChecked={index < 2}
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="max-w-2xl">
              <div className="dark:bg-zinc-900/30 bg-slate-100/40 p-6 rounded-lg border dark:border-zinc-800/50 border-slate-200/60">
                <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-4">
                  Appearance Settings
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-3">
                      Theme
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        {
                          id: 'light',
                          label: 'Light',
                          preview: 'bg-white border-2 border-slate-200',
                        },
                        {
                          id: 'dark',
                          label: 'Dark',
                          preview: 'bg-zinc-900 border-2 border-zinc-700',
                        },
                        {
                          id: 'system',
                          label: 'System',
                          preview:
                            'bg-gradient-to-r from-white to-zinc-900 border-2 border-slate-400',
                        },
                      ].map((theme) => (
                        <button
                          key={theme.id}
                          className="p-3 rounded-lg border dark:border-zinc-700/50 border-slate-200/60 hover:border-blue-500/50 transition-all duration-200"
                        >
                          <div
                            className={`w-full h-12 rounded ${theme.preview} mb-2`}
                          ></div>
                          <div className="text-sm font-medium dark:text-zinc-200 text-slate-800">
                            {theme.label}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-3">
                      Display Density
                    </h3>
                    <div className="space-y-2">
                      {['Compact', 'Normal', 'Comfortable'].map((density) => (
                        <label
                          key={density}
                          className="flex items-center p-3 dark:bg-zinc-800/30 bg-slate-100/60 rounded-lg cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="density"
                            className="mr-3"
                            defaultChecked={density === 'Normal'}
                          />
                          <span className="text-sm dark:text-zinc-200 text-slate-800">
                            {density}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
