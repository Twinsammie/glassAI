import { Link, useLocation } from "react-router-dom";
import { Sun, Moon, Home, Send, BookOpen, BarChart3 } from "lucide-react";

export default function Header({ isDark, toggleDark }) {
  const location = useLocation(); // Gives current URL path

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/chat", label: "Demo", icon: Send },
    { path: "/prompts", label: "Prompts", icon: BookOpen },
    { path: "/dashboard", label: "Dashboard", icon: BarChart3 },
  ];

  return (
    <header className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-4 mb-8 shadow-lg shadow-purple-500/10 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/50">
          <img src="/logo.svg" alt="logo" className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-bold">GlassAI</h1>
          <p className="text-xs text-gray-400">Premium Chat UI</p>
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-4 py-2 rounded-xl text-sm transition border border-white/10 flex items-center gap-2 ${
              location.pathname === item.path
                ? "bg-white/10"
                : "bg-white/5 hover:bg-white/10"
            }`}
          >
            <item.icon size={16} />
            <span>{item.label}</span>
          </Link>
        ))}
        <button
          onClick={toggleDark}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 font-semibold text-sm text-white flex items-center gap-2 hover:opacity-90 transition"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
          <span className="hidden md:inline">Theme</span>
        </button>
      </nav>

      {/* Mobile demo button */}
      <Link
        to="/chat"
        className="lg:hidden px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 font-semibold text-sm text-white"
      >
        Demo
      </Link>
    </header>
  );
}
