import { Bell } from 'lucide-react';

export function NotificationsTab() {
  const notifications = [
    {
      label: 'New Email Notifications',
      description: 'Get notified when you receive new emails',
      defaultChecked: true,
    },
    {
      label: 'Marketing Emails',
      description: 'Receive updates about new features and improvements',
      defaultChecked: false,
    },
    {
      label: 'Security Alerts',
      description: 'Important security notifications',
      defaultChecked: true,
    },
    {
      label: 'Daily Summary',
      description: 'Daily summary of your email activity',
      defaultChecked: false,
    },
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <div className="dark:bg-zinc-900/30 bg-white p-6 rounded-xl border dark:border-zinc-800/50 border-slate-200/60 shadow-sm">
        <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-6">
          Notification Preferences
        </h2>

        <div className="space-y-4">
          {notifications.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 dark:bg-zinc-800/30 bg-slate-50/60 rounded-lg border dark:border-zinc-700/30 border-slate-200/30"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 dark:bg-zinc-700/50 bg-slate-200/60 rounded-lg mt-0.5">
                  <Bell className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                </div>
                <div>
                  <div className="font-medium text-sm dark:text-zinc-200 text-slate-800">
                    {item.label}
                  </div>
                  <div className="text-xs dark:text-zinc-400 text-slate-600 mt-1">
                    {item.description}
                  </div>
                </div>
              </div>
              
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  defaultChecked={item.defaultChecked}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300/20 dark:peer-focus:ring-blue-800/20 rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-500"></div>
              </label>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 dark:bg-blue-900/20 bg-blue-50 rounded-lg border dark:border-blue-800/30 border-blue-200/60">
          <h3 className="font-medium text-sm dark:text-blue-200 text-blue-900 mb-2">
            Email Notifications
          </h3>
          <p className="text-xs dark:text-blue-300 text-blue-700">
            Manage how you receive email notifications in your browser and system settings.
          </p>
        </div>
      </div>
    </div>
  );
}
