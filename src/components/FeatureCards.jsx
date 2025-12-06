export default function FeatureCards() {
  const features = [
    {
      title: "Prompt Library",
      desc: "Save, categorize and reuse prompts for quick access.",
      icon: "📚",
    },
    {
      title: "Mini Dashboard",
      desc: "Track usage stats, tokens and activity analytics.",
      icon: "📊",
    },
    {
      title: "Mobile Ready",
      desc: "Fully responsive design optimized for all devices.",
      icon: "📱",
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
      {features.map((feature, i) => (
        <div
          key={i}
          className="glass p-6 rounded-2xl hover:bg-white/10 transition group hover:-translate-y-1 duration-300"
        >
          <div className="text-4xl mb-3 group-hover:scale-110 transition duration-300">
            {feature.icon}
          </div>
          <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
          <p className="text-sm text-gray-400">{feature.desc}</p>
        </div>
      ))}
    </div>
  );
}
