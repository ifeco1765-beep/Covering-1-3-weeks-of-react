import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("nice-user");
    return saved ? JSON.parse(saved) : null;
  });

  async function login(username, password) {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      throw new Error("Invalid username or password");
    }

    const data = await res.json();
    setUser(data);
    localStorage.setItem("nice-user", JSON.stringify(data));
    return data;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("nice-user");
  }

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}