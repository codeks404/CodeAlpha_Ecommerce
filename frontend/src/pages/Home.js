import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/api";

const CATEGORIES = ["All", "Electronics", "Clothing", "Home & Kitchen", "Sports"];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (activeCategory !== "All") params.append("category", activeCategory);
        if (search) params.append("search", search);
        const query = params.toString() ? `?${params.toString()}` : "";
       const data = await api.getProducts(query);
       setProducts(data.products);
      } catch (err) {
        setError("Couldn't load products. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchProducts, 250); // debounce search typing
    return () => clearTimeout(timeout);
  }, [activeCategory, search]);

  return (
    <div className="container">
      <div className="catalog-head">
        <div className="eyebrow">Best deals, every day</div>
        <h1>Shop everything, all in one place</h1>
       <p>Browse our wide range of electronics, clothing, kitchen essentials, and sports gear.</p>
      </div>

      <div className="filter-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`chip ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
        <input
          className="search-input"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <div className="loading-state">Loading products…</div>}
      {error && <div className="loading-state">{error}</div>}

      {!loading && !error && products.length === 0 && (
        <div className="empty-state">
          <h2>No products found</h2>
          <p>Try a different search or category.</p>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <Link to={`/product/${product._id}`} className="product-card" key={product._id}>
              <div className="product-card-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-card-body">
                <span className="product-card-category">{product.category}</span>
                <h3 className="product-card-name">{product.name}</h3>
                <div className="product-card-footer">
                  <span className="price">${product.price.toFixed(2)}</span>
                  <span className="btn btn-outline btn-sm">View</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
