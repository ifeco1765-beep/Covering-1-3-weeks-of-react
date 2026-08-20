import { createContext, useContext, useState, useEffect } from "react";

// Same pattern as CartContext: one shared value (the current theme),
// accessible from any component via useTheme(), instead of passing
// a "theme" prop down through every page.
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Read any previously saved choice on first load, default to light.
  const [theme, setTheme] = useState(
    () => localStorage.getItem("nice-theme") || "light"
  );

  // Whenever theme changes: save it, and set data-theme on <html> so
  // the CSS variables in index.css switch automatically.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nice-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}