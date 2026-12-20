
import { useEffect, useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Classic Sneakers", category: "Footwear", price: 1499, emoji: "👟", description: "Comfortable everyday sneakers" },
  { id: 2, name: "Wireless Headphones", category: "Electronics", price: 2499, emoji: "🎧", description: "Enjoy music with clear sound" },
  { id: 3, name: "Smart Watch", category: "Electronics", price: 1999, emoji: "⌚", description: "Your everyday smart companion" },
  { id: 4, name: "Travel Backpack", category: "Accessories", price: 1299, emoji: "🎒", description: "Spacious bag for every journey" },
  { id: 5, name: "Classic Sunglasses", category: "Accessories", price: 799, emoji: "🕶️", description: "Stylish shades for sunny days" },
  { id: 6, name: "Casual T-Shirt", category: "Fashion", price: 599, emoji: "👕", description: "Soft and comfortable cotton" },
  { id: 7, name: "Running Shoes", category: "Footwear", price: 1899, emoji: "🏃", description: "Made for your active lifestyle" },
  { id: 8, name: "Bluetooth Speaker", category: "Electronics", price: 1599, emoji: "🔊", description: "Portable sound for every occasion" },
  { id: 9, name: "Laptop Bag", category: "Accessories", price: 999, emoji: "💼", description: "Protect your laptop in style" },
  { id: 10, name: "Denim Jacket", category: "Fashion", price: 1799, emoji: "🧥", description: "A classic addition to your wardrobe" },
  { id: 11, name: "Mechanical Keyboard", category: "Electronics", price: 2299, emoji: "⌨️", description: "A satisfying typing experience" },
  { id: 12, name: "Wireless Mouse", category: "Electronics", price: 699, emoji: "🖱️", description: "Smooth wireless navigation" },
  { id: 13, name: "Formal Shoes", category: "Footwear", price: 2199, emoji: "👞", description: "Look sharp for every occasion" },
  { id: 14, name: "Sports Cap", category: "Fashion", price: 399, emoji: "🧢", description: "A sporty everyday essential" },
  { id: 15, name: "Wrist Watch", category: "Accessories", price: 1299, emoji: "⌚", description: "Simple and timeless design" },
  { id: 16, name: "Cotton Hoodie", category: "Fashion", price: 1199, emoji: "🧥", description: "Cozy comfort for cool days" },
  { id: 17, name: "Portable Power Bank", category: "Electronics", price: 1099, emoji: "🔋", description: "Keep your devices powered up" },
  { id: 18, name: "Leather Wallet", category: "Accessories", price: 499, emoji: "👛", description: "Carry your essentials neatly" },
  { id: 19, name: "Casual Sandals", category: "Footwear", price: 699, emoji: "🩴", description: "Lightweight comfort for daily use" },
  { id: 20, name: "Travel Trolley Bag", category: "Accessories", price: 2899, emoji: "🧳", description: "Pack smart for your next trip" },
];

const categories = ["All", "Electronics", "Fashion", "Footwear", "Accessories"];

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem("shopease-cart"));

    if (!Array.isArray(savedCart)) return [];

    return savedCart.filter(
      (item) =>
        products.some((product) => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(loadCart);
  const [showCart, setShowCart] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });

    setNotice(`${product.name} added to cart!`);
    window.setTimeout(() => setNotice(""), 2000);
  }

  function changeQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="app">
      <header className="site-header">
        <a className="logo" href="#home">
          Shop<span>Ease.</span>
        </a>

        <input
          className="search-box"
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search products"
        />

        <button
          className="cart-button"
          onClick={() => setShowCart(!showCart)}
        >
          🛒 Cart ({cartCount})
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">YOUR EVERYDAY SHOPPING DESTINATION</p>
            <h1>Discover Products You'll Love.</h1>
            <p>
              Explore fashion, electronics, footwear and everyday
              essentials—all in one place.
            </p>
            <a className="primary-button hero-button" href="#products">
              Shop Now →
            </a>
            <div className="hero-benefits">
              <span>✓ Quality Picks</span>
              <span>✓ Easy Shopping</span>
              <span>✓ Great Value</span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <span>🛍️</span>
            <span className="floating-item">🎧</span>
            <span className="floating-item second">👟</span>
          </div>
        </section>

        <section className="features">
          <article>
            <span>🚚</span>
            <div>
              <h3>Easy Shopping</h3>
              <p>Browse products with ease</p>
            </div>
          </article>
          <article>
            <span>💎</span>
            <div>
              <h3>Quality Choices</h3>
              <p>Options for everyday needs</p>
            </div>
          </article>
          <article>
            <span>🛒</span>
            <div>
              <h3>Simple Cart</h3>
              <p>Manage your shopping items</p>
            </div>
          </article>
        </section>

        <section className="section" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>Explore Products</h2>
              <p className="section-subtitle">
                Find something perfect for you.
              </p>
            </div>

            <select
              className="category-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by category"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </option>
              ))}
            </select>
          </div>

          <p className="result-count">
            Showing {filteredProducts.length} of {products.length} products
          </p>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-image category-${product.category.toLowerCase()}`}>
                  <span>{product.emoji}</span>
                  <span className="product-tag">Popular Pick</span>
                </div>

                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>

                  <div className="product-bottom">
                    <span className="product-price">
                      {formatPrice(product.price)}
                    </span>
                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-message">
              <span>🔎</span>
              <h3>No products found</h3>
              <p>Try another search or select a different category.</p>
              <button
                className="primary-button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {showCart && (
          <section className="section" id="cart">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR SELECTION</p>
                <h2>Shopping Cart</h2>
              </div>
              <button
                className="secondary-button"
                onClick={() => setShowCart(false)}
              >
                Close ✕
              </button>
            </div>

            <div className="cart-section">
              {cart.length === 0 ? (
                <div className="empty-message">
                  <span>🛒</span>
                  <h3>Your cart is empty</h3>
                  <p>Add products to see them here.</p>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <div className="cart-product">
                        <span className="cart-emoji">{item.emoji}</span>
                        <div>
                          <h3>{item.name}</h3>
                          <p>{formatPrice(item.price)} each</p>
                        </div>
                      </div>

                      <div className="quantity-controls">
                        <button
                          onClick={() => changeQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => changeQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>

                      <strong>
                        {formatPrice(item.price * item.quantity)}
                      </strong>

                      <button
                        className="remove-button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </article>
                  ))}

                  <div className="cart-summary">
                    <p>
                      Total items: <strong>{cartCount}</strong>
                    </p>
                    <p className="cart-total">
                      Total: {formatPrice(cartTotal)}
                    </p>
                    <button
                      className="primary-button"
                      onClick={() =>
                        window.alert(
                          "This is a demo storefront. Online checkout has not been connected yet."
                        )
                      }
                    >
                      Proceed to Checkout →
                    </button>
                    <p className="demo-note">
                      Demo only — no real payment will be processed.
                    </p>
                  </div>
                </>
              )}
            </div>
          </section>
        )}
      </main>

      {notice && <div className="toast" role="status">{notice}</div>}

      <footer className="site-footer">
        <a className="logo footer-logo" href="#home">
          Shop<span>Ease.</span>
        </a>
        <p>Your everyday shopping destination.</p>
        <p>© {new Date().getFullYear()} ShopEase. Student project demo.</p>
      </footer>
    </div>
  );
}

export default App;
