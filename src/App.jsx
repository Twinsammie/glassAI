import React, { useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Chat from "./pages/Chat";
import Prompts from "./pages/Prompts";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import ParticleBackground from "./components/ParticleBackground"; // Optional

export default function App() {
  const [isDark, setIsDark] = useState(true);

  React.useEffect(() => {
    document.documentElement.className = isDark ? "dark" : "";
  }, [isDark]);

  return (
    <HashRouter>
      <div
        className={`min-h-screen ${
          isDark ? "bg-[#0d0f18] text-white" : "bg-gray-50 text-gray-900"
        } transition-colors duration-300`}
      >
        <ParticleBackground />
        <div className="max-w-7xl mx-auto px-4 py-6 relative z-10">
          <Header isDark={isDark} toggleDark={() => setIsDark((d) => !d)} />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/prompts" element={<Prompts />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/settings"
              element={
                <Settings
                  isDark={isDark}
                  toggleDark={() => setIsDark((d) => !d)}
                />
              }
            />
            <Route path="/profile" element={<Profile />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </HashRouter>
  );
}
