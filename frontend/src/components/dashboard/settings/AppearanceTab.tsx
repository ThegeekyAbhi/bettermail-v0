import { Palette, Monitor, Sun, Moon } from 'lucide-react';

export function AppearanceTab() {
  const themes = [
    {
      id: 'light',
      label: 'Light',
      icon: Sun,
      preview: 'bg-white border-2 border-slate-200',
      description: 'Clean and bright interface',
    },
    {
      id: 'dark',
      label: 'Dark',
      icon: Moon,
      preview: 'bg-zinc-900 border-2 border-zinc-700',
      description: 'Easy on the eyes',
    },
    {
      id: 'system',
      label: 'System',
      icon: Monitor,
      preview:
        'bg-gradient-to-r from-white to-zinc-900 border-2 border-slate-400',
      description: 'Match your device settings',
    },
  ];

  const densities = [
    {
      id: 'compact',
      label: 'Compact',
      description: 'More content, less space',
    },
    { id: 'normal', label: 'Normal', description: 'Balanced layout' },
    {
      id: 'comfortable',
      label: 'Comfortable',
      description: 'More space, easier reading',
    },
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <div className="dark:bg-zinc-900/30 bg-white p-6 rounded-xl border dark:border-zinc-800/50 border-slate-200/60 shadow-sm">
        <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-6">
          Appearance Settings
        </h2>

        <div className="space-y-8">
          {/* Theme Selection */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Palette className="h-5 w-5 dark:text-zinc-400 text-slate-600" />
              <h3 className="font-medium dark:text-zinc-200 text-slate-800">
                Theme
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  className="group p-4 rounded-xl border dark:border-zinc-700/50 border-slate-200/60 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all duration-200 text-left"
                >
                  <div
                    className={`w-full h-16 rounded-lg ${theme.preview} mb-3 flex items-center justify-center`}
                  >
                    <theme.icon className="h-6 w-6 text-slate-400" />
                  </div>
                  <div className="font-medium text-sm dark:text-zinc-200 text-slate-800 mb-1">
                    {theme.label}
                  </div>
                  <div className="text-xs dark:text-zinc-400 text-slate-600">
                    {theme.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Display Density */}
          <div>
            <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-4">
              Display Density
            </h3>
            <div className="space-y-3">
              {densities.map((density) => (
                <label
                  key={density.id}
                  className="flex items-center p-4 dark:bg-zinc-800/30 bg-slate-50/60 rounded-lg cursor-pointer border dark:border-zinc-700/30 border-slate-200/30 hover:border-blue-200 dark:hover:border-blue-800/50 transition-all"
                >
                  <input
                    type="radio"
                    name="density"
                    className="w-4 h-4 text-blue-600 dark:bg-zinc-700 border-slate-300 dark:border-zinc-600 focus:ring-blue-500 dark:focus:ring-blue-400 mr-4"
                    defaultChecked={density.id === 'normal'}
                  />
                  <div>
                    <div className="font-medium text-sm dark:text-zinc-200 text-slate-800">
                      {density.label}
                    </div>
                    <div className="text-xs dark:text-zinc-400 text-slate-600">
                      {density.description}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div className="pt-6 border-t dark:border-zinc-800/50 border-slate-200/60">
            <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-4">
              Additional Options
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 dark:bg-zinc-800/30 bg-slate-50/60 rounded-lg">
                <div>
                  <div className="text-sm font-medium dark:text-zinc-200 text-slate-800">
                    Reduce animations
                  </div>
                  <div className="text-xs dark:text-zinc-400 text-slate-600">
                    Minimize motion for better performance
                  </div>
                </div>
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 dark:bg-zinc-700 border-slate-300 dark:border-zinc-600 rounded focus:ring-blue-500"
                />
              </label>

              <label className="flex items-center justify-between p-3 dark:bg-zinc-800/30 bg-slate-50/60 rounded-lg">
                <div>
                  <div className="text-sm font-medium dark:text-zinc-200 text-slate-800">
                    Show email previews
                  </div>
                  <div className="text-xs dark:text-zinc-400 text-slate-600">
                    Display email content preview in list
                  </div>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-blue-600 dark:bg-zinc-700 border-slate-300 dark:border-zinc-600 rounded focus:ring-blue-500"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
