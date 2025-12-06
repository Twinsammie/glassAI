const stats = [
  {
    label: "Total Chats",
    value: "247",
    icon: "💬",
    color: "from-purple-500 to-violet-500",
  },
  {
    label: "Tokens Used",
    value: "1.2M",
    icon: "⚡",
    color: "from-blue-500 to-cyan-500",
  },
  {
    label: "Time Saved",
    value: "48h",
    icon: "⏱️",
    color: "from-green-500 to-emerald-500",
  },
  {
    label: "Word Count",
    value: "89K",
    icon: "📝",
    color: "from-orange-500 to-red-500",
  },
];

const recentActivities = [
  { action: "Chat session completed", time: "2 minutes ago", tokens: "450" },
  { action: "Prompt used: Email draft", time: "15 minutes ago", tokens: "280" },
  { action: "New chat created", time: "1 hour ago", tokens: "0" },
  { action: "Chat session completed", time: "2 hours ago", tokens: "620" },
];

export default function Dashboard() {
  return (
    <div className="animate-fade-in space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
        <p className="text-gray-400">Track your AI usage and analytics</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:-translate-y-1 transition duration-300 group cursor-pointer shadow-lg hover:shadow-purple-500/20 flex flex-col items-center"
          >
            <div
              className={`text-3xl p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-20 mb-4`}
            >
              {stat.icon}
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>
      {/* Recent activity table */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
        <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivities.map((activity, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              <div>
                <div className="font-semibold text-sm">{activity.action}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {activity.time}
                </div>
              </div>
              <div className="text-sm text-purple-400 font-semibold">
                {activity.tokens} tokens
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
