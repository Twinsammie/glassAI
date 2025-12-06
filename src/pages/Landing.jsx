import HeroSection from '../components/HeroSection';
import FeatureCards from '../components/FeatureCards';

// Dummy data for DemoScreenshots, WhatsIncluded, PricingTables, FAQSection
const demoScreenshots = [
  { title: "Chat Interface", img: "/assets/demo-imgs/chat.png" },
  { title: "Prompt Library", img: "/assets/demo-imgs/prompts.png" },
  { title: "Dashboard", img: "/assets/demo-imgs/dashboard.png" },
  { title: "Settings", img: "/assets/demo-imgs/settings.png" },
  { title: "Mobile View", img: "/assets/demo-imgs/mobile.png" }
];

const whatsIncluded = [
  "HTML & JSX files", "Tailwind CSS config", "Reusable components", "Demo images", "Documentation PDF", "Figma preview link"
];

const pricing = [
  { name: "Single License", price: "$19", features: ["Use in 1 project", "6 months updates"], popular: true },
  { name: "Extended", price: "$49", features: ["Multi-projects", "Commercial use", "12 months updates"] },
  { name: "Developer", price: "$99", features: ["Unlimited projects", "Priority support", "Lifetime updates"] },
];

const faqs = [
  { q: "Does it support dark & light mode?", a: "Yes! You can toggle between modern dark and light theme in settings." },
  { q: "Is it responsive/mobile-friendly?", a: "100%. Every component adapts gracefully down to small screens." },
  { q: "Can I add my own AI backend?", a: "Absolutely. The chat logic is decoupled, so you can plug in OpenAI, Replicate, etc." },
  { q: "Figma design source available?", a: "Yes, Figma preview is included in the package for easy customization." },
];

export default function Landing({ setPage }) {
  return (
    <div className="space-y-16 animate-fade-in">
      <HeroSection setPage={setPage} />
      <FeatureCards />
      {/* DEMO SCREENSHOTS */}
      <div>
        <h3 className="font-bold text-2xl mb-4">Live Demo Screenshots</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {demoScreenshots.map((shot, i) => (
            <div key={i} className="glass rounded-xl p-2 flex flex-col items-center hover:-translate-y-1 hover:shadow-xl transition duration-300">
              <div className="bg-white/10 backdrop-blur-xl rounded-xl mb-2 overflow-hidden h-24 w-full flex items-center justify-center">
                <img src={shot.img} alt={shot.title} className="object-contain h-full w-full"/>
              </div>
              <div className="text-sm font-semibold">{shot.title}</div>
            </div>
          ))}
        </div>
      </div>
      {/* WHAT'S INCLUDED */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-bold text-xl mb-2">What’s Included</h3>
        <ul className="list-disc ml-6 text-gray-300 space-y-1">
          {whatsIncluded.map((item,i)=>(
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
      {/* PRICING TABLES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pricing.map((p, idx) => (
          <div key={idx} className={`glass rounded-2xl p-6 border-2 ${p.popular ? 'border-purple-400 shadow-xl' : 'border-white/20'} flex flex-col items-center`}>
            <h4 className="font-bold text-lg">{p.name}</h4>
            <div className="text-2xl font-extrabold mb-2">{p.price}</div>
            <ul className="text-sm text-gray-300 mb-3">
              {p.features.map((f,i)=>(<li key={i}>- {f}</li>))}
            </ul>
            <button className="px-4 py-2 rounded-xl accent-gradient text-black font-semibold mt-auto">{p.popular ? "Buy Now" : "Select"}</button>
          </div>
        ))}
      </div>
      {/* FAQ SECTION */}
      <div>
        <h3 className="font-bold text-xl mb-4">FAQ</h3>
        <div className="space-y-4">
          {faqs.map((faq,i)=>(
            <div key={i} className="glass rounded-xl p-4 border-l-4 border-gradient-to-r from-purple-500 to-blue-500">
              <div className="font-semibold mb-1">{faq.q}</div>
              <div className="text-gray-300">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}