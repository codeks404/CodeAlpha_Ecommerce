import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const justPlaced = searchParams.get("placed");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await api.getMyOrders();
        setOrders(data);
      } catch (err) {
        setError("Couldn't load your orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="container">
      <div className="page-head"><h1>My orders</h1></div>
      <div style={{ paddingTop: 24, paddingBottom: 64 }}>
        {justPlaced && (
          <div className="success-banner">
            Order placed successfully! Your order is now pending processing.
          </div>
        )}

        {loading && <div className="loading-state">Loading…</div>}
        {error && <div className="loading-state">{error}</div>}

        {!loading && !error && orders.length === 0 && (
          <div className="empty-state">
            <h2>No orders yet</h2>
            <p>Once you place an order, it'll show up here.</p>
          </div>
        )}

        {orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-card-head">
              <span>Order #{order._id.slice(-8).toUpperCase()} · {new Date(order.createdAt).toLocaleDateString()}</span>
              <span className="status-badge">{order.status}</span>
            </div>
            {order.items.map((item, idx) => (
              <div className="order-line" key={idx}>
                <span>{item.name} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-total" style={{ marginTop: 10 }}>
              <span>Total</span>
              <span>${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
