import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  function handleSubmit(e) {
    e.preventDefault();
    
    navigate(query.trim() ? `/?q=${encodeURIComponent(query.trim())}` : "/");
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          NI<span>CE</span>
        </Link>

        <form className="navbar-search" onSubmit={handleSubmit}>
          <div className="search-input">
            <span className="search-icon">⌕</span>
            <input
              className="input"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </div>
        </form>

        <nav className="navbar-links">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <span className="theme-toggle-knob">{theme === "light" ? "☀" : "☾"}</span>
          </button>
          {isAuthenticated ? (
            <button
              className="btn btn-secondary"
              onClick={() => {
                logout();
                navigate("/");
              }}
              title={`Logged in as ${user.username}`}
            >
              Log out
            </button>
          ) : (
            <Link to="/login" className="btn btn-secondary">
              Log in
            </Link>
          )}
          <Link to="/cart" className="cart-pill">
            Cart
            <span className="cart-pill-count">{totalItems}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}