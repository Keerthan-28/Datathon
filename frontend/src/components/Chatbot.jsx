import React, { useState } from "react";
import { Send } from "lucide-react";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 Hi! I’m your AI financial assistant. How can I help today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulated AI response delay
    setTimeout(() => {
      const aiReplies = [
        "💰 Tip: Start tracking your monthly expenses for better savings insights.",
        "📊 Did you know? Paying EMIs on time can boost your credit score by 10–20 points.",
        "🧠 Smart Move: Diversify your investments — don’t rely only on one asset.",
        "💳 Keeping your credit utilization below 30% helps maintain a strong credit score.",
        "🏦 Consider setting up auto-pay to avoid late fees.",
      ];

      const randomReply = aiReplies[Math.floor(Math.random() * aiReplies.length)];
      setMessages((prev) => [...prev, { sender: "bot", text: randomReply }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-lg p-4 h-[500px]">
      {/* Header */}
      <div className="text-lg font-bold text-purple-700 mb-2 flex items-center gap-2">
        🤖 FinSight Chatbot
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 p-2">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`px-4 py-2 rounded-2xl max-w-[80%] ${
                msg.sender === "user"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 dark:text-gray-100"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="text-gray-500 italic text-sm animate-pulse">AI is typing...</div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about finance, savings, or credit..."
          className="flex-1 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-xl shadow-md transition"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
