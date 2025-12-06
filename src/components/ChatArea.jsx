import React, { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

const initialMessages = [
  {
    type: "bot",
    text: "Welcome to GlassAI — try typing something and press Enter.",
  },
  { type: "user", text: "What’s a ‘glassmorphic’ UI?" },
  {
    type: "bot",
    text: "Glassmorphism is a design style using frosted panels, gradients, and subtle borders for a modern look. Want to see a code example?",
  },
];

export default function ChatArea() {
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    setMessages((prev) => [...prev, { type: "user", text: inputText }]);
    setInputText("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: `Demo reply for: "${inputText}" - Replace with your own API logic!`,
        },
      ]);
    }, 1000);
  };

  return (
    <section className="flex flex-col h-full bg-white/5 backdrop-blur-xl border border-white/20 rounded-xl shadow-lg p-4">
      <div className="flex-1 overflow-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.type === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-2xl shadow ${
                msg.type === "bot"
                  ? "bg-white/5 backdrop-blur-xl border border-white/10"
                  : "bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-blue-500/30"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              {/* Example code block for bot message */}
              {msg.type === "bot" && msg.text.includes("code example") && (
                <pre className="bg-[#191e2e] rounded-xl border border-white/10 p-3 mt-3 text-xs text-blue-200 font-mono">
                  {`<div className="glass rounded-xl p-6 bg-white/10 backdrop-blur-xl" />`}
                </pre>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow flex gap-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
              <div
                className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              />
              <div
                className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.4s" }}
              />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex gap-3">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          rows={1}
          className="flex-1 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/20 p-3 resize-none outline-none focus:border-purple-500/50 transition"
          placeholder="Type a message..."
        />
        <button
          onClick={handleSend}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 font-semibold flex items-center gap-2 shadow-lg hover:opacity-90 transition"
        >
          <Send size={18} />
        </button>
      </div>
    </section>
  );
}
