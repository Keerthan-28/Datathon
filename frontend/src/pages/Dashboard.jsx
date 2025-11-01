// src/pages/Dashboard.jsx
import React from "react";
import { LogOut, Bot, BarChart3, Shield, Gamepad2, User } from "lucide-react";

export default function Dashboard({ onLogout }) {
  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-purple-700 to-blue-600 text-white p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-8">FinSight</h1>
          <nav className="flex flex-col gap-4">
            <button className="flex items-center gap-2 hover:bg-white/10 p-2 rounded">
              <BarChart3 size={18} /> Dashboard
            </button>
            <button className="flex items-center gap-2 hover:bg-white/10 p-2 rounded">
              <Bot size={18} /> AI Chatbot
            </button>
            <button className="flex items-center gap-2 hover:bg-white/10 p-2 rounded">
              <Shield size={18} /> Security
            </button>
            <button className="flex items-center gap-2 hover:bg-white/10 p-2 rounded">
              <Gamepad2 size={18} /> Gamification
            </button>
            <button className="flex items-center gap-2 hover:bg-white/10 p-2 rounded">
              <User size={18} /> Profile
            </button>
          </nav>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 hover:bg-white/10 p-2 rounded mt-6"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-2xl font-semibold mb-6">Welcome back 👋</h2>

        {/* Credit Score Card */}
        <section className="bg-white p-6 rounded-2xl shadow mb-6">
          <h3 className="text-lg font-semibold mb-2">AI Credit Score</h3>
          <div className="text-4xl font-bold text-purple-700">742</div>
          <p className="text-gray-500 mt-2">Excellent Credit</p>
        </section>

        {/* Graph Placeholder */}
        <section className="bg-white p-6 rounded-2xl shadow mb-6">
          <h3 className="text-lg font-semibold mb-2">Income vs Expenses</h3>
          <div className="h-48 flex items-center justify-center text-gray-400">
            [Graph Placeholder]
          </div>
        </section>

        {/* AI Tips */}
        <section className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-semibold mb-2">AI Financial Tips</h3>
          <ul className="list-disc list-inside text-gray-600">
            <li>Consider automating your savings for consistency.</li>
            <li>Reduce unnecessary subscriptions to boost credit score.</li>
            <li>Pay bills before due dates to maintain credit health.</li>
          </ul>
        </section>

        {/* Floating Chatbot */}
        <div className="fixed bottom-6 right-6">
          <button className="bg-purple-700 text-white p-4 rounded-full shadow-lg hover:bg-purple-600 transition">
            <Bot size={24} />
          </button>
        </div>
      </main>
    </div>
  );
}
