import { Link } from "react-router-dom";

// Props in: a single product object. This component doesn't know where the
// data came from (API, search results, filtered list) - it just displays it.
export default function ProductCard({ product }) {
  const inStock = product.stock > 0;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card-img">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="product-card-body">
        <span className="product-card-tag">{product.category}</span>
        <h3 className="product-card-title">{product.title}</h3>
        <div className="product-card-footer">
          <span className="price">${product.price}</span>
          <span className={`stock-badge ${inStock ? "stock-in" : "stock-out"}`}>
            {inStock ? "In stock" : "Out of stock"}
          </span>
        </div>
      </div>
    </Link>
  );
}
