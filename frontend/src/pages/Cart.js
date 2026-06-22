import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container empty-state">
        <h2>Your cart is empty</h2>
        <p>Browse the catalog to find something worth keeping.</p>
        <Link to="/" className="btn btn-dark" style={{ marginTop: 16, display: "inline-flex" }}>
          Back to catalog
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="container">
      <div className="page-head"><h1>Your cart</h1></div>
      <div className="cart-layout">
        <div>
          {items.map(({ product, quantity }) => (
            <div className="cart-item" key={product._id}>
              <div className="cart-item-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="cart-item-info">
                <span className="cart-item-name">{product.name}</span>
                <span className="link-muted">${product.price.toFixed(2)} each</span>
                <div className="cart-item-row">
                  <div className="qty-control">
                    <button onClick={() => updateQuantity(product._id, quantity - 1)}>−</button>
                    <span>{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product._id, Math.min(product.stock, quantity + 1))}
                    >
                      +
                    </button>
                  </div>
                  <button className="remove-link" onClick={() => removeFromCart(product._id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="summary-card">
          <h3>Order summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
