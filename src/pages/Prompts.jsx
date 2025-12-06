const prompts = [
  {
    title: "Write a blog intro",
    category: "Marketing",
    text: "Write an engaging introduction for a blog post about AI startups.",
  },
  {
    title: "Summarize text",
    category: "Utility",
    text: "Summarize the following paragraph into bullet points.",
  },
  {
    title: "Translate to Spanish",
    category: "Language",
    text: 'Translate this sentence to Spanish: "Welcome to GlassAI."',
  },
  {
    title: "Code review",
    category: "Development",
    text: "Review this code and suggest improvements.",
  },
  {
    title: "Email draft",
    category: "Business",
    text: "Draft a professional email about a product release.",
  },
  {
    title: "Social media post",
    category: "Marketing",
    text: "Create an engaging social media post for an app launch.",
  },
];

export default function Prompts() {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Prompt Library</h2>
        <p className="text-gray-400">
          Save time with pre-built prompts for common tasks
        </p>
      </div>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search prompts..."
          className="w-full md:w-96 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/20 outline-none focus:border-purple-500/50 transition"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prompts.map((prompt, i) => (
          <div
            key={i}
            className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:border-purple-500/50 hover:-translate-y-1 transition duration-300 group cursor-pointer shadow-lg"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold mb-1">{prompt.title}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 border border-purple-500/50">
                  {prompt.category}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">{prompt.text}</p>
            <button className="w-full px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 font-semibold opacity-0 group-hover:opacity-100 transition">
              Use This Prompt
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
