
import { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import {
  Search,
  ShoppingCart,
  Menu,
  X,
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  Zap,
  UserCircle,
} from "lucide-react";

import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";
import CustomerRegister from "./pages/CustomerRegister";
import Cart from "./pages/Cart";
import Checkout from "./pages/CheckoutPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";

import api from "./services/api";

// HOME PAGE
function HomePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");

  // Current logged-in user
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await api.get("/products");

        setProducts(response.data.products || []);
        setError("");
      } catch (err) {
        console.error("Product fetch error:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Fetch customer's cart
  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setCartCount(0);
        return;
      }

      try {
        const response = await api.get("/cart");
        const items = response.data.cart?.items || [];

        const totalQuantity = items.reduce(
          (total, item) => total + item.quantity,
          0
        );

        setCartCount(totalQuantity);
      } catch (err) {
        console.error("Cart fetch error:", err);
      }
    };

    fetchCart();
  }, []);

  // Dynamic categories
  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category?.name)
        .filter(Boolean)
    ),
  ];

  // Search and category filtering
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" ||
        product.category?.name === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  // Add to cart
  const addToCart = async (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartMessage("Please login before adding products to your cart.");
      return;
    }

    try {
      const response = await api.post("/cart", {
        productId,
        quantity: 1,
      });

      const items = response.data.cart?.items || [];

      const totalQuantity = items.reduce(
        (total, item) => total + item.quantity,
        0
      );

      setCartCount(totalQuantity);
      setCartMessage("Product added to cart successfully!");
    } catch (err) {
      console.error("Add to cart error:", err);

      setCartMessage(
        err.response?.data?.message ||
          "Unable to add product to cart."
      );
    }
  };

  // Customer logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setLoggedInUser(null);
    setCartCount(0);
    setCartMessage("You have logged out successfully.");
    setMobileMenu(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Announcement bar */}
      <div className="bg-slate-950 px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
        Free shipping on orders above ₹999 | Shop your favourites today!
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">

          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            Mini<span className="text-orange-500">Store.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link to="/" className="text-orange-500">
              Home
            </Link>

            <a href="#products" className="hover:text-orange-500">
              Shop
            </a>

            <a href="#categories" className="hover:text-orange-500">
              Categories
            </a>

            <a href="#footer" className="hover:text-orange-500">
              Contact
            </a>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-5 md:flex">

            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="relative rounded-full p-2 hover:bg-slate-100"
            >
              <ShoppingCart size={21} />

              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            </Link>
<Link
    to="/my-orders"
    onClick={() => setMobileMenu(false)}
  >
    My Orders
  </Link>
            {loggedInUser ? (
              <div className="flex items-center gap-3">
  <UserCircle
    size={30}
    className="text-orange-500"
    strokeWidth={1.8}
  />

  <span className="text-sm font-semibold text-slate-600">
    Hi, {loggedInUser.name}
  </span>

  <button
    onClick={handleLogout}
    className="rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
  >
    Logout
  </button>
</div>
            ) : (
              <div className="flex items-center gap-5">
                <Link
                  to="/login"
                  className="rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                >
                  Register
                </Link>
              </div>
            )}

          </div>

          {/* Mobile menu button */}
          <button
            className="rounded-lg p-2 hover:bg-slate-100 md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

        </div>

        {/* Mobile navigation */}
        {mobileMenu && (
          <div className="border-t border-slate-100 px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-4 text-sm font-medium">

              <Link
                to="/"
                onClick={() => setMobileMenu(false)}
              >
                Home
              </Link>

              <a
                href="#products"
                onClick={() => setMobileMenu(false)}
              >
                Shop
              </a>

              <a
                href="#categories"
                onClick={() => setMobileMenu(false)}
              >
                Categories
              </a>

              <Link
                to="/cart"
                onClick={() => setMobileMenu(false)}
              >
                Shopping Cart ({cartCount})
              </Link>

              {loggedInUser ? (
                <>
                  <span className="font-semibold text-slate-600">
                    Hi, {loggedInUser.name}
                  </span>

<Link
    to="/my-orders"
    className="text-sm font-semibold text-slate-600 hover:text-orange-500"
  >
    My Orders
  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left font-semibold text-orange-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenu(false)}
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setMobileMenu(false)}
                  >
                    Register
                  </Link>
                </>
              )}

            </nav>
          </div>
        )}

      </header>

      <main>

        {/* Hero section */}
        <section className="bg-orange-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8">

            <div>
              <span className="mb-5 inline-block rounded-full bg-orange-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                Your everyday shopping destination
              </span>

              <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Discover products you'll{" "}
                <span className="text-orange-500">love.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
                Explore quality products, discover great deals and enjoy a
                simple shopping experience with MiniStore.
              </p>

              <a
                href="#products"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Explore Products <ArrowRight size={18} />
              </a>

              <div className="mt-9 flex flex-wrap gap-6 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={19} className="text-orange-500" />
                  Quality products
                </span>

                <span className="flex items-center gap-2">
                  <Truck size={19} className="text-orange-500" />
                  Easy delivery
                </span>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1000"
                alt="Shopping bags and products"
                className="h-72 w-full rounded-3xl object-cover shadow-xl sm:h-96"
              />

              <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-4 shadow-lg sm:-left-5">
                <p className="text-xs text-slate-500">
                  Discover something new
                </p>

                <p className="mt-1 text-lg font-extrabold">
                  Every single day.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Benefits */}
        <section className="border-b border-slate-100">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-3 lg:px-8">

            <div className="flex items-center gap-4">
              <Truck className="text-orange-500" size={28} />
              <div>
                <p className="font-bold">Free Shipping</p>
                <p className="text-xs text-slate-500">
                  On orders above ₹999
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ShieldCheck className="text-orange-500" size={28} />
              <div>
                <p className="font-bold">Secure Shopping</p>
                <p className="text-xs text-slate-500">
                  Safe and secure checkout
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Headphones className="text-orange-500" size={28} />
              <div>
                <p className="font-bold">Customer Support</p>
                <p className="text-xs text-slate-500">
                  We're here to help
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Products */}
        <section
          id="products"
          className="mx-auto max-w-7xl px-5 py-16 lg:px-8"
        >
          <div id="categories" className="mb-8">

            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Our collection
            </p>

            <div className="mt-2 flex flex-col justify-between gap-5 md:flex-row md:items-end">

              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  Explore our products
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Find something perfect for your everyday needs.
                </p>
              </div>

              <div className="flex w-full items-center gap-2 rounded-full border border-slate-200 px-4 py-3 md:max-w-xs">
                <Search size={19} className="shrink-0 text-slate-400" />

                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>

            </div>
          </div>

          {/* Category filters */}
          <div className="mb-8 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  category === item
                    ? "bg-slate-950 text-white"
                    : "border border-slate-200 text-slate-600 hover:border-orange-500 hover:text-orange-500"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Cart feedback */}
          {cartMessage && (
            <p className="mb-5 rounded-lg bg-orange-50 p-3 text-sm text-orange-700">
              {cartMessage}
            </p>
          )}

          {/* Loading */}
          {loading && (
            <p className="py-10 text-center text-slate-500">
              Loading products...
            </p>
          )}

          {/* Error */}
          {error && (
            <p className="py-10 text-center text-red-500">
              {error}
            </p>
          )}

          {/* Product grid */}
          {!loading && !error && (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {filteredProducts.map((product) => (
                  <article
                    key={product._id}
                    className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative overflow-hidden bg-slate-50">

                      <img
                        src={
                          product.image ||
                          "https://placehold.co/600x400?text=Product"
                        }
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://placehold.co/600x400?text=Product";
                        }}
                        alt={product.name}
                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-orange-600 shadow-sm">
                        Available
                      </span>

                    </div>

                    <div className="p-5">

                      <p className="text-xs font-medium text-slate-400">
                        {product.category?.name || "Uncategorized"}
                      </p>

                      <h3 className="mt-2 min-h-12 font-bold leading-6">
                        {product.name}
                      </h3>

                      <p className="mt-3 text-sm text-slate-500">
                        {product.stock > 0
                          ? `${product.stock} items in stock`
                          : "Out of stock"}
                      </p>

                      <div className="mt-4">
                        <span className="text-lg font-extrabold">
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <button
                        disabled={product.stock <= 0}
                        onClick={() => addToCart(product._id)}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 py-3 text-sm font-bold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-slate-400"
                      >
                        <ShoppingCart size={17} />

                        {product.stock > 0
                          ? "Add to Cart"
                          : "Out of Stock"}
                      </button>

                    </div>
                  </article>
                ))}

              </div>

              {filteredProducts.length === 0 && (
                <div className="py-16 text-center">
                  <Search size={35} className="mx-auto text-slate-300" />

                  <h3 className="mt-4 text-xl font-bold">
                    No products found
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Try another search or category.
                  </p>
                </div>
              )}
            </>
          )}

        </section>

        {/* Promotional banner */}
        <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-950 px-8 py-10 text-white md:flex-row md:items-center md:px-12">

            <div>
              <span className="flex items-center gap-2 text-sm font-bold text-orange-400">
                <Zap size={17} /> MINI STORE DEALS
              </span>

              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Great products. Great prices.
              </h2>

              <p className="mt-2 text-sm text-slate-300">
                Discover your next favourite product today.
              </p>
            </div>

            <a
              href="#products"
              className="rounded-full bg-orange-500 px-7 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              Shop Now
            </a>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer id="footer" className="bg-slate-950 px-5 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-2xl font-extrabold">
              Mini<span className="text-orange-500">Store.</span>
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Your everyday shopping destination.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} MiniStore. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

// MAIN APP WITH ROUTING
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<CustomerRegister />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/my-orders" element={<MyOrders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
