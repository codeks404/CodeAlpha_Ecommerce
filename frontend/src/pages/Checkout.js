import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { api } from "../api/api";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ fullName: "", address: "", city: "", postalCode: "", country: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const orderItems = items.map((i) => ({ product: i.product._id, quantity: i.quantity }));
      const order = await api.placeOrder({ items: orderItems, shippingAddress: form });
      clearCart();
      navigate(`/orders?placed=${order._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="page-head"><h1>Checkout</h1></div>
      <div className="cart-layout">
        <form onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="field">
            <label>Full name</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Address</label>
            <input name="address" value={form.address} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>City</label>
            <input name="city" value={form.city} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Postal code</label>
            <input name="postalCode" value={form.postalCode} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Country</label>
            <input name="country" value={form.country} onChange={handleChange} required />
          </div>

          <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
            {submitting ? "Placing order…" : `Place order — $${totalPrice.toFixed(2)}`}
          </button>
        </form>

        <div className="summary-card">
          <h3>Order summary</h3>
          {items.map(({ product, quantity }) => (
            <div className="summary-row" key={product._id}>
              <span>{product.name} × {quantity}</span>
              <span>${(product.price * quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
