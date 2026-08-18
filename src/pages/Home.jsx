import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import StateMessage from "../components/StateMessage";
import Button from "../components/Button";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const activeCategory = searchParams.get("category") || "all";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Categories only need to load once, so this effect has no dependencies.
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        // DummyJSON returns objects like { slug, name, url }
        setCategories(data.map((c) => (typeof c === "string" ? c : c.slug)));
      })
      .catch(() => {
        /* categories are a "nice to have" filter - fail silently */
      });
  }, []);

  // Products re-fetch whenever the search query or category changes.
  useEffect(() => {
    setLoading(true);
    setError(null);

    let url = "https://dummyjson.com/products?limit=100";
    if (query) {
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`;
    } else if (activeCategory !== "all") {
      url = `https://dummyjson.com/products/category/${activeCategory}`;
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then((data) => setProducts(data.products || []))
      .catch(() => setError("We couldn't load products right now. Please try again."))
      .finally(() => setLoading(false));
  }, [query, activeCategory]);

  function handleCategoryClick(category) {
    const next = new URLSearchParams();
    if (category !== "all") next.set("category", category);
    // Picking a category clears any active text search.
    setSearchParams(next);
  }

  return (
    <div className="container">
      <section className="hero">
        <p className="hero-eyebrow">Marketly · everyday goods, curated</p>
        <h1>Find what you need, straight from the shelf.</h1>
        <p>
          Browse electronics, home goods, beauty and more — search, filter, and
          add straight to your cart.
        </p>

        <div className="filter-row">
          <button
            className={`filter-chip ${activeCategory === "all" ? "active" : ""}`}
            onClick={() => handleCategoryClick("all")}
          >
            All
          </button>
          {categories.slice(0, 10).map((category) => (
            <button
              key={category}
              className={`filter-chip ${activeCategory === category ? "active" : ""}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category.replace(/-/g, " ")}
            </button>
          ))}
        </div>
      </section>

      {query && (
        <p className="results-count">
          Showing results for <strong>&quot;{query}&quot;</strong>
        </p>
      )}

      {loading && <Loader message="Fetching products..." />}

      {!loading && error && (
        <StateMessage
          type="error"
          title="Something went wrong"
          description={error}
          action={
            <Button onClick={() => setSearchParams(new URLSearchParams(searchParams))}>
              Try again
            </Button>
          }
        />
      )}

      {!loading && !error && products.length === 0 && (
        <StateMessage
          type="empty"
          title="No products found"
          description="Try a different search term or clear your filters."
        />
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <p className="results-count">{products.length} products</p>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
