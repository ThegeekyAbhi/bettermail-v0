import { Save } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { userService } from '@/services/user.service';

export function ProfileTab() {
  const { user, setUser } = useAuthStore();
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  console.log('User data in ProfileTab:', user);

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: '',
    avatar: user?.avatar || '',
  });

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

      setUser(updatedUser);
      setSaveMessage('Profile updated successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      console.error('Failed to update profile:', error);
      setSaveMessage('Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="dark:bg-zinc-900/30 bg-white p-6 rounded-xl border dark:border-zinc-800/50 border-slate-200/60 shadow-sm">
        <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-6">
          Profile Information
        </h2>

        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <img
              src={profileData.avatar || '/default-avatar.png'}
              alt={profileData.name || 'User'}
              className="h-16 w-16 rounded-full object-cover border border-gray-300 dark:border-zinc-700"
            />
            <div>
              <span className="text-sm text-gray-500">Profile Photo</span>
            </div>
          </div>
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
              className="w-full px-4 py-3 rounded-lg border dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-200 border-slate-300/60 bg-slate-50/60 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
              placeholder="Enter your full name"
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
              className="w-full px-4 py-3 rounded-lg border dark:border-zinc-700/50 dark:bg-zinc-800/30 dark:text-zinc-400 border-slate-300/60 bg-slate-100/30 text-slate-600 opacity-75 cursor-not-allowed"
            />
            <p className="text-xs dark:text-zinc-500 text-slate-500 mt-2">
              Email address cannot be changed for security reasons
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium dark:text-zinc-300 text-slate-700 mb-2">
              Bio <span className="text-slate-400">(Optional)</span>
            </label>
            <textarea
              value={profileData.bio}
              onChange={(e) =>
                setProfileData({ ...profileData, bio: e.target.value })
              }
              rows={4}
              className="w-full px-4 py-3 rounded-lg border dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:text-zinc-200 border-slate-300/60 bg-slate-50/60 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>

          <div className="pt-4 border-t dark:border-zinc-800/50 border-slate-200/60">
            <button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-blue-400 disabled:to-blue-400 text-white rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium shadow-lg disabled:cursor-not-allowed"
            >
              <Save className="h-4 w-4" />
              {isSaving ? 'Saving Changes...' : 'Save Changes'}
            </button>

            {saveMessage && (
              <p
                className={`text-sm mt-3 ${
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
  );
}
