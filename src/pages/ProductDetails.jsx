import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import StateMessage from "../components/StateMessage";
import Button from "../components/Button";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setAdded(false);

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch(() => setError("We couldn't find that product."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader message="Loading product..." />;

  if (error || !product) {
    return (
      <div className="container">
        <StateMessage
          type="error"
          title="Product unavailable"
          description={error}
          action={<Button onClick={() => navigate("/")}>Back to shop</Button>}
        />
      </div>
    );
  }

  const inStock = product.stock > 0;

  function handleAddToCart() {
    addToCart(product, quantity);
    setAdded(true);
  }

  return (
    <div className="container">
      <div className="details-grid">
        <div className="details-img">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div>
          <span className="details-eyebrow">{product.category}</span>
          <h1 className="details-title">{product.title}</h1>
          <p className="details-price">${product.price}</p>
          <p className="details-desc">{product.description}</p>

          <div className="details-meta">
            <span>
              Status:{" "}
              <strong style={{ color: inStock ? "var(--market-dark)" : "var(--warn)" }}>
                {inStock ? `${product.stock} in stock` : "Out of stock"}
              </strong>
            </span>
            {product.rating && <span>Rating: {product.rating} / 5</span>}
          </div>

          {added && (
            <div className="banner banner-success">Added to cart.</div>
          )}

          {inStock && (
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <div className="qty-control">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity <= 1}>
                  −
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>
          )}

          <Button onClick={handleAddToCart} disabled={!inStock}>
            {inStock ? "Add to cart" : "Out of stock"}
          </Button>
        </div>
      </div>
    </div>
  );
}
