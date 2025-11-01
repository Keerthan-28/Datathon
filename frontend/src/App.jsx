// src/App.jsx
import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import Chatbot from "./components/Chatbot";
import Login from "./components/Login";
import Signup from "./components/Signup";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [view, setView] = useState("login");

  // On mount → check saved token
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      setView("dashboard");
    }
  }, []);

  // On login success
  const handleLogin = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setView("dashboard");
  };

  // On signup success
  const handleSignupSuccess = () => setView("login");

  // On logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setView("login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-200 via-pink-100 to-blue-100 font-sans relative">
      {/* --- Login Page --- */}
      {view === "login" && !token && (
        <>
          <Login onLogin={handleLogin} />
          <p className="mt-4 text-sm text-gray-700">
            Don’t have an account?{" "}
            <button
              onClick={() => setView("signup")}
              className="text-purple-700 hover:underline font-semibold"
            >
              Sign Up
            </button>
          </p>
        </>
      )}

      {/* --- Signup Page --- */}
      {view === "signup" && (
        <>
          <Signup onSignupSuccess={handleSignupSuccess} />
          <p className="mt-4 text-sm text-gray-700">
            Already have an account?{" "}
            <button
              onClick={() => setView("login")}
              className="text-purple-700 hover:underline font-semibold"
            >
              Log In
            </button>
          </p>
        </>
      )}

      {/* --- Dashboard Page --- */}
      {view === "dashboard" && token && (
        <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 min-h-screen flex items-center justify-center font-inter p-6">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-6xl transition duration-500 hover:shadow-purple-500/20">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-gray-900 dark:text-gray-100 font-extrabold text-4xl tracking-wide">
                DATATHON 2K25 — FinSight Dashboard
              </h1>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-400 transition"
              >
                Logout
              </button>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Dashboard Section */}
              <div className="col-span-2 bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 transition transform hover:-translate-y-1 hover:shadow-2xl">
                <h2 className="text-2xl font-semibold text-purple-700 dark:text-purple-400 mb-4">
                  📊 Dashboard
                </h2>
                <Dashboard />
              </div>

              {/* Chatbot Section */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 transition transform hover:-translate-y-1 hover:shadow-2xl">
                <h2 className="text-2xl font-semibold text-purple-700 dark:text-purple-400 mb-4">
                  🤖 Chatbot Assistant
                </h2>
                <Chatbot />
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-10 text-gray-700 dark:text-gray-400 text-sm">
              <p>© 2025 Datathon 2K25 | Built with ❤️ using React + Tailwind CSS</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
