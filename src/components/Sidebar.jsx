import { Plus } from "lucide-react";
const chatHistory = [
  {
    name: "Project Ideas Brainstorm",
    lastMessage: "Let's explore AI startups 🚀",
    time: "2h ago",
  },
  {
    name: "Analytics Dashboard",
    lastMessage: "Show me monthly user stats.",
    time: "1d ago",
  },
  {
    name: "Recipe Recommendations",
    lastMessage: "Find me vegan lunch recipes.",
    time: "3d ago",
  },
  {
    name: "Support Chat",
    lastMessage: "How can I reset my password?",
    time: "5d ago",
  },
];
export default function Sidebar() {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-4 h-[calc(100vh-180px)] overflow-auto">
      <button className="w-full mb-4 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition">
        <Plus size={20} /> New Chat
      </button>
      <div className="space-y-2">
        {chatHistory.map((chat, i) => (
          <div
            key={i}
            className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition cursor-pointer"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-sm truncate">{chat.name}</p>
                <p className="text-xs text-gray-400 truncate">
                  {chat.lastMessage}
                </p>
              </div>
              <span className="text-xs text-gray-400">{chat.time}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Account section / shortcuts */}
      <div className="mt-8 pt-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 ring-2 ring-white/20"></div>
          <div>
            <div className="font-semibold text-sm">Jane Doe</div>
            <div className="text-xs text-gray-400">Pro Plan</div>
          </div>
        </div>
      </div>
    </div>
  );
}
