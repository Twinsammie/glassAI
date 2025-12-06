import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import PromptLibrarySidebar from '../components/PromptLibrarySidebar';

export default function Chat() {
  // Dummy session info
  const sessionInfo = {
    botName: "GlassAI Assistant",
    model: "gpt-5-thinking-mini",
    status: "Active",
    online: true
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
      <aside className="lg:col-span-3"><Sidebar /></aside>
      <section className="lg:col-span-6">
        {/* Chat header */}
        <div className="glass p-4 rounded-2xl flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 ring-2 ring-white/20 shadow-lg shadow-blue-500/50" />
            <div>
              <div className="font-semibold">{sessionInfo.botName}</div>
              <div className="text-xs text-gray-400">Model: {sessionInfo.model}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${sessionInfo.online ? "bg-green-500 animate-pulse" : "bg-gray-500"}`} />
            <span className="text-xs text-gray-400">{sessionInfo.status}</span>
          </div>
        </div>
        <ChatArea />
      </section>
      <aside className="lg:col-span-3 hidden lg:block"><PromptLibrarySidebar /></aside>
    </div>
  );
}