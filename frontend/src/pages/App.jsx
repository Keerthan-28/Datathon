// src/App.jsx
import React, { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [view, setView] = useState("login");

  const handleLogin = () => setView("dashboard");
  const handleSignupSuccess = () => setView("login");
  const handleLogout = () => {
    localStorage.removeItem("token");
    setView("login");
  };

  return (
    <>
      {view === "login" && (
        <Login onLogin={handleLogin} />
      )}
      {view === "signup" && (
        <Signup onSignupSuccess={handleSignupSuccess} />
      )}
      {view === "dashboard" && (
        <Dashboard onLogout={handleLogout} />
      )}

      {/* Switch link */}
      {view !== "dashboard" && (
        <div className="absolute bottom-6 w-full text-center text-sm">
          {view === "login" ? (
            <p>
              Don’t have an account?{" "}
              <button
                onClick={() => setView("signup")}
                className="text-blue-600 font-semibold"
              >
                Sign up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button
                onClick={() => setView("login")}
                className="text-blue-600 font-semibold"
              >
                Log in
              </button>
            </p>
          )}
        </div>
      )}
    </>
  );
}
