const settingsOptions = [
  {
    label: "Show timestamps",
    desc: "Display message timestamps",
    checked: true,
  },
  {
    label: "Sound effects",
    desc: "Play sounds for notifications",
    checked: false,
  },
  {
    label: "Code syntax highlighting",
    desc: "Highlight code blocks",
    checked: true,
  },
];

export default function Settings({ isDark, toggleDark }) {
  return (
    <div className="animate-fade-in max-w-3xl">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Settings</h2>
        <p className="text-gray-400">Customize your GlassAI experience</p>
      </div>
      <div className="space-y-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
          <h3 className="font-bold mb-4">Appearance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">Theme</div>
                <div className="text-sm text-gray-400">
                  Choose your preferred theme
                </div>
              </div>
              <button
                onClick={toggleDark}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 font-semibold hover:opacity-90 transition"
              >
                {isDark ? "Dark" : "Light"}
              </button>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div>
                <div className="font-semibold">Accent Color</div>
                <div className="text-sm text-gray-400">
                  Customize the gradient accent
                </div>
              </div>
              <div className="flex gap-2">
                {/* Example accent color choices */}
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 cursor-pointer hover:scale-110 transition duration-300 shadow-lg" />
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 cursor-pointer hover:scale-110 transition duration-300 shadow-lg" />
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 cursor-pointer hover:scale-110 transition duration-300 shadow-lg" />
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 cursor-pointer hover:scale-110 transition duration-300 shadow-lg" />
              </div>
            </div>
          </div>
        </div>
        {/* Chat settings toggles */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
          <h3 className="font-bold mb-4">Chat Settings</h3>
          <div className="space-y-4">
            {settingsOptions.map((setting, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{setting.label}</div>
                  <div className="text-sm text-gray-400">{setting.desc}</div>
                </div>
                <input
                  type="checkbox"
                  checked={setting.checked}
                  readOnly
                  className="w-6 h-6 accent-gradient rounded-full border-none focus:ring-2 focus:ring-purple-500"
                  style={{ accentColor: "#A56BFF" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
