import React, { useState } from "react";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar */}
      <aside className="md:w-1/4 bg-gradient-to-b from-purple-600 to-pink-500 text-white rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
        <h2 className="text-2xl font-bold mb-2">💳 FinSight</h2>
        <button
          onClick={() => setActiveSection("credit")}
          className={`text-left px-3 py-2 rounded-lg transition ${
            activeSection === "credit" ? "bg-white text-purple-700 font-bold" : "hover:bg-white/20"
          }`}
        >
          Check Credit Score
        </button>
        <button
          onClick={() => setActiveSection("fraud")}
          className={`text-left px-3 py-2 rounded-lg transition ${
            activeSection === "fraud" ? "bg-white text-purple-700 font-bold" : "hover:bg-white/20"
          }`}
        >
          Fraud Detection
        </button>
        <button
          onClick={() => setActiveSection("mentor")}
          className={`text-left px-3 py-2 rounded-lg transition ${
            activeSection === "mentor" ? "bg-white text-purple-700 font-bold" : "hover:bg-white/20"
          }`}
        >
          AI Financial Mentor
        </button>
        <button
          onClick={() => setActiveSection("security")}
          className={`text-left px-3 py-2 rounded-lg transition ${
            activeSection === "security" ? "bg-white text-purple-700 font-bold" : "hover:bg-white/20"
          }`}
        >
          Security Center
        </button>
        <button
          onClick={() => setActiveSection("gamify")}
          className={`text-left px-3 py-2 rounded-lg transition ${
            activeSection === "gamify" ? "bg-white text-purple-700 font-bold" : "hover:bg-white/20"
          }`}
        >
          Gamification
        </button>
        <button
          onClick={() => setActiveSection("profile")}
          className={`text-left px-3 py-2 rounded-lg transition ${
            activeSection === "profile" ? "bg-white text-purple-700 font-bold" : "hover:bg-white/20"
          }`}
        >
          Profile & Settings
        </button>
      </aside>

      {/* Main Content Area */}
      <section className="flex-1 bg-white/70 dark:bg-gray-900/70 rounded-2xl p-8 shadow-xl backdrop-blur-md min-h-[400px]">
        {activeSection === "home" && (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">
              Welcome to FinSight Dashboard ✨
            </h2>
            <p className="text-gray-700">
              Select an option from the sidebar to explore features like Credit Score Analysis,
              Fraud Detection, AI Tips, and more.
            </p>
          </div>
        )}

        {activeSection === "credit" && (
          <div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">Your Credit Score</h2>
            <p className="text-gray-700 mb-4">
              Fetching your AI-based credit score analysis...
            </p>
            <div className="bg-gradient-to-r from-green-400 to-blue-400 text-white p-6 rounded-xl shadow-md text-center">
              <h3 className="text-5xl font-extrabold">785</h3>
              <p className="mt-2 text-lg">Excellent Credit Health ✅</p>
            </div>
          </div>
        )}

        {activeSection === "fraud" && (
          <div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">Fraud Detection</h2>
            <p className="text-gray-700 mb-4">
              Our system uses AI to detect any suspicious transactions or activities linked to your account.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>No unusual transactions detected ✅</li>
              <li>All linked devices are verified 🔒</li>
              <li>Account last scanned: 2 mins ago ⏱</li>
            </ul>
          </div>
        )}

        {activeSection === "mentor" && (
          <div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">AI Financial Mentor 🤖</h2>
            <p className="text-gray-700 mb-4">
              Smart AI insights to optimize your monthly expenses and savings.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>💡 Spend less than 30% of your income on EMIs.</li>
              <li>📈 Invest 20% of your salary in mutual funds or ETFs.</li>
              <li>🛡 Always keep 3 months of expenses as an emergency fund.</li>
            </ul>
          </div>
        )}

        {activeSection === "security" && (
          <div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">Security Center 🔐</h2>
            <p className="text-gray-700 mb-4">
              Manage account security and data access.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>2FA Authentication: <span className="text-green-600 font-semibold">Enabled</span></li>
              <li>Recent Login: Chrome - 2 hrs ago</li>
              <li>Data Access: Consent Granted ✅</li>
            </ul>
          </div>
        )}

        {activeSection === "gamify" && (
          <div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">Gamification 🎮</h2>
            <p className="text-gray-700 mb-4">
              Earn points for good financial behavior!
            </p>
            <div className="bg-yellow-100 p-6 rounded-xl text-center">
              <h3 className="text-4xl font-bold text-yellow-700">🏆 1250 Points</h3>
              <p className="mt-2">You're a Smart Saver! 💰</p>
            </div>
          </div>
        )}

        {activeSection === "profile" && (
          <div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">Profile & Settings ⚙</h2>
            <p className="text-gray-700 mb-2">Name: <span className="font-semibold">DK_BOSS</span></p>
            <p className="text-gray-700 mb-2">Email: <span className="font-semibold">user@example.com</span></p>
            <p className="text-gray-700">Member Since: <span className="font-semibold">Jan 2025</span></p>
          </div>
        )}
      </section>
    </div>
  );
}