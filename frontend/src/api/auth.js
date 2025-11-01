const BASE_URL = "http://localhost:5000/api/auth";

// Signup function
export const signup = async ({ username, email, password }) => {
  try {
    const res = await fetch(`${BASE_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });
    return await res.json();
  } catch (error) {
    console.error("Signup error:", error);
    return { error: "Network error" };
  }
};

// Login function
export const login = async ({ email, password }) => {
  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    return await res.json();
  } catch (error) {
    console.error("Login error:", error);
    return { error: "Network error" };
  }
};
