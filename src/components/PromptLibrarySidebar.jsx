const quickPrompts = [
  {
    title: "Write a blog intro",
    category: "Marketing",
    text: "Write an engaging intro for a blog post about AI design.",
  },
  {
    title: "Summarize text",
    category: "Utility",
    text: "Summarize the following paragraph in bullets.",
  },
  {
    title: "Translate to Spanish",
    category: "Language",
    text: "Translate this text to Spanish...",
  },
  {
    title: "Code review",
    category: "Development",
    text: "Review this code for improvements.",
  },
];

export default function PromptLibrarySidebar() {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-4 h-[calc(100vh-180px)] overflow-auto shadow-xl">
      <h4 className="font-bold mb-4 flex items-center gap-2">Quick Prompts</h4>
      <div className="space-y-3">
        {quickPrompts.map((prompt, i) => (
          <div
            key={i}
            className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition cursor-pointer group"
          >
            <div>
              <div className="text-sm font-semibold">{prompt.title}</div>
              <div className="text-xs text-gray-400 mt-1">
                {prompt.category}
              </div>
              <div className="text-xs text-gray-500 mt-1">{prompt.text}</div>
              <button
                className="w-full mt-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-xs font-semibold opacity-0 group-hover:opacity-100 transition"
                onClick={() => {}}
              >
                Use Prompt
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
