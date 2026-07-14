import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="brand">
          Shop<span className="brand-mark">Ease</span>
        </Link>

        <nav className="nav-links">
          {user ? (
            <>
              <Link to="/orders" className="link-muted">My Orders</Link>
              <span className="link-muted">Hi, {user.name.split(" ")[0]}</span>
              <button className="link-muted" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="link-muted">Log in</Link>
              <Link to="/register" className="link-muted">Sign up</Link>
            </>
          )}
          <Link to="/cart" className="nav-cart">
            Cart
            {totalItems > 0 && <span className="nav-cart-count">{totalItems}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
