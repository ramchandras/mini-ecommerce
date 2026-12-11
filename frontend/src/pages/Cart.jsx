
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  ShoppingCart,
} from "lucide-react";
import api from "../services/api";

function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get("/cart");
      setCart(response.data.cart?.items || []);
      setError("");
    } catch (err) {
      console.error("Cart fetch error:", err);
      setError(
        err.response?.data?.message || "Unable to load your cart."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    fetchCart();
  }, []);

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;

    try {
      setUpdatingId(itemId);
      await api.put(`/cart/${itemId}`, { quantity });
      await fetchCart();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to update quantity."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const removeItem = async (itemId) => {
    try {
      setUpdatingId(itemId);
      await api.delete(`/cart/${itemId}`);
      await fetchCart();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to remove product."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const subtotal = cart.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.quantity;
  }, 0);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 50;
  const total = subtotal + shipping;

  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
        <p className="text-slate-400">Loading your cart...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1120] text-white">

      {/* Header */}
      <header className="border-b border-slate-800 bg-[#111827] px-5 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold">
            Mini<span className="text-orange-500">Store.</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-orange-500"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12">

        {/* Page Heading */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-orange-500">
            <ShoppingCart size={19} />
            <span className="text-sm font-semibold">
              Your Shopping
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-white">
            Shopping Cart
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            {totalItems} item(s) in your cart
          </p>
        </div>

        {/* Error */}
        {error && (
          <p className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </p>
        )}

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#111827] px-5 py-16 text-center shadow-xl">
            <ShoppingBag
              size={50}
              className="mx-auto text-slate-600"
            />

            <h2 className="mt-5 text-xl font-bold text-white">
              Your cart is empty
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Add some products to get started.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex rounded-full bg-orange-500 px-7 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">

            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-2">

              {cart.map((item) => {
                const product = item.product;

                if (!product) return null;

                return (
                  <div
                    key={item._id}
                    className="flex flex-col gap-5 rounded-2xl border border-slate-800 bg-[#111827] p-5 shadow-lg sm:flex-row sm:items-center"
                  >
                    <img
                      src={
                        product.image ||
                        "https://placehold.co/200x200?text=Product"
                      }
                      alt={product.name}
                      className="h-28 w-full rounded-xl object-cover sm:w-28"
                    />

                    <div className="flex-1">
                      <p className="text-xs text-slate-500">
                        {product.category?.name || "Product"}
                      </p>

                      <h3 className="mt-1 font-bold text-white">
                        {product.name}
                      </h3>

                      <p className="mt-2 font-extrabold text-orange-500">
                        {formatCurrency(product.price)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="mt-4 flex flex-wrap items-center gap-4">

                        <div className="flex items-center rounded-lg border border-slate-700 bg-slate-800">
                          <button
                            disabled={
                              updatingId === item._id ||
                              item.quantity <= 1
                            }
                            onClick={() =>
                              updateQuantity(
                                item._id,
                                item.quantity - 1
                              )
                            }
                            className="p-2 text-slate-300 transition hover:text-orange-500 disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={15} />
                          </button>

                          <span className="min-w-8 text-center text-sm font-bold text-white">
                            {item.quantity}
                          </span>

                          <button
                            disabled={
                              updatingId === item._id ||
                              item.quantity >= product.stock
                            }
                            onClick={() =>
                              updateQuantity(
                                item._id,
                                item.quantity + 1
                              )
                            }
                            className="p-2 text-slate-300 transition hover:text-orange-500 disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <button
                          disabled={updatingId === item._id}
                          onClick={() => removeItem(item._id)}
                          className="flex items-center gap-1 text-sm font-medium text-red-400 transition hover:text-red-300 disabled:opacity-40"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>

                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-xs text-slate-500">
                        Item total
                      </p>

                      <p className="mt-1 font-extrabold text-white">
                        {formatCurrency(
                          product.price * item.quantity
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg">
              <h2 className="text-xl font-extrabold text-white">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between">
                  <span className="text-slate-400">
                    Subtotal ({totalItems} items)
                  </span>

                  <span className="font-semibold text-white">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">
                    Shipping
                  </span>

                  <span className="font-semibold text-white">
                    {shipping === 0 ? "Free" : formatCurrency(shipping)}
                  </span>
                </div>

                <div className="border-t border-slate-700 pt-4">
                  <div className="flex justify-between text-base font-extrabold">
                    <span className="text-white">Total</span>

                    <span className="text-orange-500">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>

              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="mt-7 w-full rounded-xl bg-orange-500 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Proceed to Checkout
              </button>

              <p className="mt-4 text-center text-xs text-slate-500">
                Secure checkout | Cash on Delivery
              </p>
            </aside>

          </div>
        )}

      </main>
    </div>
  );
}

export default Cart;
