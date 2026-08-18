import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-img">
        <img src={item.thumbnail} alt={item.title} />
      </div>

      <div>
        <p className="cart-item-title">{item.title}</p>
        <div className="qty-control">
          <button
            aria-label="Decrease quantity"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            −
          </button>
          <span>{item.quantity}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item-right">
        <span className="price">${(item.price * item.quantity).toFixed(2)}</span>
        <button className="btn btn-danger" onClick={() => removeFromCart(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}
