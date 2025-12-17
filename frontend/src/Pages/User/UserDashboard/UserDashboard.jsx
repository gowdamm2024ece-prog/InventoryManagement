// src/pages/user/UserDashboard.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../../redux/api"; // your thunk from redux/api.js
import "./UserDashboard.css";

function UserDashboard() {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.products || []);
  const currUser = useSelector((state) => state.curr_user);

  // local cart in this page: [{ product, quantity }]
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      await dispatch(fetchProducts());
      setLoading(false);
    };
    loadProducts();
  }, [dispatch]);

  const handleQuantityChange = (id, value) => {
    const qty = Math.max(1, Number(value) || 1);
    setCartItems((prev) => {
      const exists = prev.find((item) => item.product._id === id);
      if (!exists) {
        // quantity edited before clicking "Add" – keep just temp value
        return [...prev, { product: products.find((p) => p._id === id), quantity: qty }];
      }
      return prev.map((item) =>
        item.product._id === id ? { ...item, quantity: qty } : item
      );
    });
  };

  const getQuantityForProduct = (id) => {
    const item = cartItems.find((i) => i.product._id === id);
    return item ? item.quantity : 1;
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.product._id === product._id);
      if (exists) {
        // increase quantity by 1 when clicking again
        return prev.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="user-dashboard">
      <header className="user-dashboard__header">
        <h2>Available Products</h2>
        <div className="user-dashboard__summary">
          <span>Logged in as: {currUser ? currUser.name : "Guest"}</span>
          <span>Cart items: {totalItems}</span>
        </div>
      </header>

      <div className="user-dashboard__grid">
        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          products.map((p) => (
            <div key={p._id} className="user-dashboard__card">
            <img
              src={p.image}
              alt={p.name}
              className="user-dashboard__image"
            />
            <h4 className="user-dashboard__name">{p.name}</h4>
            <p className="user-dashboard__price">₹{p.price}</p>

            <div className="user-dashboard__quantity-row">
              <label>Qty:</label>
              <input
                type="number"
                min="1"
                value={getQuantityForProduct(p._id)}
                onChange={(e) => handleQuantityChange(p._id, e.target.value)}
              />
            </div>

            <button
              className="user-dashboard__add-btn"
              onClick={() => handleAddToCart(p)}
            >
              Add to Cart
            </button>
            </div>
          ))
        )}
      </div>

      {/* simple preview; next step is Cart page that reads cartItems from Redux or context */}
      <section className="user-dashboard__cart-preview">
        <h3>Cart Preview</h3>
        {cartItems.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <ul>
            {cartItems.map(({ product, quantity }) => (
              <li key={product._id}>
                {product.name} × {quantity}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default UserDashboard;
