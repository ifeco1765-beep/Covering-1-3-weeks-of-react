import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Input from "../components/Input";
import Button from "../components/Button";
import StateMessage from "../components/StateMessage";

const PAYMENT_METHODS = ["Card", "Cash on delivery", "Bank transfer"];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  payment: "Card",
};

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [success, setSuccess] = useState(null); // holds the created order once submitted

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear a field's error as soon as the user starts fixing it.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!form.email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.phone.trim()) {
      next.phone = "Phone number is required.";
    } else if (!/^[0-9+\-\s]{7,}$/.test(form.phone)) {
      next.phone = "Enter a valid phone number.";
    }
    if (!form.address.trim()) next.address = "Delivery address is required.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      // DummyJSON's /products/add is a practice endpoint - it simulates a
      // create without persisting data
      const res = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Order for ${form.name}`,
          customer: form,
          items: items.map((item) => ({
            id: item.id,
            title: item.title,
            quantity: item.quantity,
            price: item.price,
          })),
          total: subtotal,
        }),
      });

      if (!res.ok) throw new Error("Order failed");
      const data = await res.json();

      setSuccess({ id: data.id, ...form });
      clearCart();
    } catch (err) {
      setSubmitError("We couldn't place your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="container">
        <StateMessage
          type="empty"
          title="Order placed!"
          description={`Thanks, ${success.name}. Your order #${success.id} is confirmed and will be sent to ${success.address}.`}
          action={
            <Link to="/">
              <Button>Continue shopping</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <StateMessage
          type="empty"
          title="Nothing to check out"
          description="Add some products to your cart first."
          action={
            <Link to="/">
              <Button>Browse products</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="checkout-layout">
        <form className="form-section" onSubmit={handleSubmit} noValidate>
          <h1 style={{ fontSize: 22, marginBottom: 20 }}>Checkout</h1>

          {submitError && <div className="banner banner-error">{submitError}</div>}

          <div className="form-row">
            <Input
              id="name"
              label="Full name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              error={errors.name}
            />
            <Input
              id="email"
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              error={errors.email}
            />
          </div>

          <div className="form-row">
            <Input
              id="phone"
              label="Phone"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              error={errors.phone}
            />
            <Input
              id="address"
              label="Delivery address"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              error={errors.address}
            />
          </div>

          <div className="field">
            <label>Payment method</label>
            <div className="payment-options">
              {PAYMENT_METHODS.map((method) => (
                <button
                  type="button"
                  key={method}
                  className={`payment-chip ${form.payment === method ? "active" : ""}`}
                  onClick={() => handleChange("payment", method)}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" block disabled={submitting}>
            {submitting ? "Placing order..." : `Place order · $${subtotal.toFixed(2)}`}
          </Button>
        </form>

        <aside className="summary-card">
          <h3 style={{ fontSize: 16, marginBottom: 16 }}>Order items</h3>
          {items.map((item) => (
            <div className="order-line" key={item.id}>
              <span className="order-line-title">
                {item.title} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
