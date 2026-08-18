import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import StateMessage from "../components/StateMessage";
import Button from "../components/Button";

export default function Cart() {
  const { items, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <StateMessage
          type="empty"
          title="Your cart is empty"
          description="Browse the shop and add something you like."
          action={
            <Link to="/">
              <Button>Browse products</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  return (
    <div className="container">
      <div className="cart-layout">
        <div>
          <h1 style={{ fontSize: 24, marginBottom: 8 }}>Your cart</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13, marginBottom: 8 }}>
            {items.length} item{items.length > 1 ? "s" : ""}
          </p>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <aside className="summary-card">
          <h3 style={{ fontSize: 16, marginBottom: 16 }}>Order summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout">
            <Button block>Checkout</Button>
          </Link>
        </aside>
      </div>
    </div>
  );
}
