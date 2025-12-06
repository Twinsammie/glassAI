export default function HeroSection({ setPage }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          AI Chat Interface for Modern Applications
        </h2>
        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
          A luxurious ChatGPT-style template with glass morphism, gradients,
          rich components, and dark/light mode. Elevate your SaaS, startup, or
          dashboard instantly!
        </p>
        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={() => setPage("chat")}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 font-bold hover:opacity-90 shadow-lg shadow-purple-500/50"
          >
            🚀 Live Demo
          </button>
          <button className="px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/20 hover:bg-white/10 transition">
            📖 Documentation
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { icon: "🎨", title: "Glassmorphic", desc: "Modern blur effects" },
            { icon: "🌓", title: "Dark + Light", desc: "Two themes included" },
            { icon: "📱", title: "Responsive", desc: "Mobile-first design" },
            { icon: "⚡", title: "Fast", desc: "Optimized for speed" },
            { icon: "🎯", title: "Customizable", desc: "Easy to adapt" },
            { icon: "✨", title: "Premium", desc: "High-quality visuals" },
          ].map((item, i) => (
            <div
              key={i}
              className="glass p-4 rounded-xl text-center hover:bg-white/10 transition hover:-translate-y-1 duration-300"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <h4 className="text-sm font-semibold">{item.title}</h4>
              <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Chat mockup card */}
      <div className="glass p-6 rounded-3xl glow-gradient shadow-2xl shadow-purple-500/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 ring-2 ring-white/20"></div>
            <div>
              <div className="text-sm font-semibold">Assistant</div>
              <div className="text-xs text-gray-400">Online</div>
            </div>
          </div>
          <div className="text-xs text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
            Preview
          </div>
        </div>
        <div className="h-64 overflow-auto rounded-xl bg-[#1f2233] border border-white/10 p-4 space-y-3">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-xl max-w-[85%]">
            <p className="text-sm text-gray-200">
              Hello! I'm GlassAI — a styled chat interface demo. Ask me
              anything.
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-blue-500/30 p-3 rounded-xl max-w-[70%] ml-auto text-right">
            <p className="text-sm">Show me a quick recipe for pancakes.</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-xl max-w-[85%]">
            <p className="text-sm text-gray-200">
              Here you go — 5 steps to make fluffy pancakes...
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <input
            className="flex-1 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/20 p-3 outline-none focus:border-purple-500/50 transition"
            placeholder="Try: What is glassmorphism?"
          />
          <button className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 font-semibold hover:opacity-90 transition">
            Send
          </button>
        </div>
      </div>
    </section>
  );
}
