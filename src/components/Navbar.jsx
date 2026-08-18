import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  function handleSubmit(e) {
    e.preventDefault();
    // Search always happens on the Home page, so typing anywhere and
    // hitting enter takes you there with ?q= set.
    navigate(query.trim() ? `/?q=${encodeURIComponent(query.trim())}` : "/");
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          market<span>ly</span>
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
          <Link to="/cart" className="cart-pill">
            Cart
            <span className="cart-pill-count">{totalItems}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
