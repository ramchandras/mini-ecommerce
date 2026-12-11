
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  ShoppingBag,
  MapPin,
  CreditCard,
  Truck,
} from "lucide-react";
import api from "../services/api";

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const [successOrder, setSuccessOrder] = useState(null);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    const fetchCart = async () => {
      try {
        const response = await api.get("/cart");
        const items = response.data.cart?.items || [];

        setCart(items);

        if (items.length === 0) {
          navigate("/cart");
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load cart."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [navigate]);

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value,
    });
  };

  const subtotal = cart.reduce(
    (total, item) =>
      total + (item.product?.price || 0) * item.quantity,
    0
  );

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 50;
  const total = subtotal + shipping;

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");

    const {
      fullName,
      phone,
      address,
      city,
      state,
      postalCode,
    } = shippingAddress;

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !state.trim() ||
      !postalCode.trim()
    ) {
      setError("Please fill in all shipping address fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(postalCode)) {
      setError("Please enter a valid 6-digit postal code.");
      return;
    }

    try {
      setPlacingOrder(true);

      const response = await api.post("/orders", {
        shippingAddress,
        paymentMethod: "COD",
      });

      setSuccessOrder(response.data.order);
      setCart([]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to place your order. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
        <p className="text-slate-400">Loading checkout...</p>
      </div>
    );
  }

  // Order success screen
  if (successOrder) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1120] px-5 py-10">
        <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#111827] p-8 text-center shadow-2xl">

          <CheckCircle
            size={65}
            className="mx-auto text-green-500"
          />

          <h1 className="mt-5 text-2xl font-extrabold text-white">
            Order Placed Successfully!
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Thank you for shopping with MiniStore. Your order has
            been received.
          </p>

          <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800 p-5 text-left">

            <p className="text-sm text-slate-400">Order ID</p>

            <p className="mt-1 break-all font-bold text-white">
              {successOrder._id}
            </p>

            <p className="mt-4 text-sm text-slate-400">
              Total Amount
            </p>

            <p className="mt-1 text-xl font-extrabold text-orange-500">
              {formatCurrency(successOrder.totalAmount)}
            </p>

            <p className="mt-3 text-sm text-slate-400">
              Payment Method: Cash on Delivery
            </p>

            <p className="mt-3 text-sm text-green-400">
              Your order confirmation email will be sent to your registered email.
            </p>
          </div>

          <Link
            to="/my-orders"
            className="mt-7 inline-flex w-full justify-center rounded-xl bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
          >
            View My Orders
          </Link>

          <Link
            to="/"
            className="mt-3 inline-flex w-full justify-center rounded-xl border border-slate-700 py-3 font-semibold text-slate-300 transition hover:bg-slate-800"
          >
            Continue Shopping
          </Link>

        </div>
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
            to="/cart"
            className="flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-orange-500"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>

        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12">

        {/* Heading */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-orange-500">
            <ShoppingBag size={19} />
            <span className="text-sm font-semibold">
              Complete Your Purchase
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-white">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Enter your delivery details to complete your order.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <form
          onSubmit={handlePlaceOrder}
          className="grid gap-8 lg:grid-cols-3"
        >

          {/* Shipping Information */}
          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg lg:col-span-2">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-500/10 p-3 text-orange-500">
                <MapPin size={22} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Shipping Information
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Where should we deliver your order?
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">

              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Full Name
                </label>

                <input
                  name="fullName"
                  value={shippingAddress.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  required
                />
              </div>

              {/* Phone */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Phone Number
                </label>

                <input
                  name="phone"
                  type="tel"
                  value={shippingAddress.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={inputClass}
                  required
                />
              </div>

              {/* Address */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Full Address
                </label>

                <textarea
                  name="address"
                  value={shippingAddress.address}
                  onChange={handleChange}
                  placeholder="House number, street, area"
                  rows={3}
                  className={inputClass}
                  required
                />
              </div>

              {/* City */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  City
                </label>

                <input
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleChange}
                  placeholder="City"
                  className={inputClass}
                  required
                />
              </div>

              {/* State */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  State
                </label>

                <input
                  name="state"
                  value={shippingAddress.state}
                  onChange={handleChange}
                  placeholder="State"
                  className={inputClass}
                  required
                />
              </div>

              {/* Postal Code */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Postal Code
                </label>

                <input
                  name="postalCode"
                  value={shippingAddress.postalCode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  maxLength={6}
                  className={inputClass}
                  required
                />
              </div>

            </div>

            {/* Payment Method */}
            <div className="mt-9 border-t border-slate-700 pt-7">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-orange-500/10 p-3 text-orange-500">
                  <CreditCard size={22} />
                </div>

                <h2 className="text-xl font-extrabold text-white">
                  Payment Method
                </h2>
              </div>

              <div className="mt-5 rounded-xl border-2 border-orange-500 bg-orange-500/10 p-5">

                <div className="flex items-center gap-3">

                  <input
                    type="radio"
                    checked
                    readOnly
                    className="accent-orange-500"
                  />

                  <div>
                    <p className="font-bold text-white">
                      Cash on Delivery (COD)
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Pay when your order arrives.
                    </p>
                  </div>

                  <Truck
                    size={25}
                    className="ml-auto text-orange-500"
                  />

                </div>

              </div>
            </div>

          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-lg">

            <h2 className="text-xl font-extrabold text-white">
              Order Summary
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {cart.length} product type(s)
            </p>

            <div className="mt-6 space-y-4">

              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between gap-3 text-sm"
                >
                  <span className="text-slate-400">
                    {item.product.name} × {item.quantity}
                  </span>

                  <span className="shrink-0 font-semibold text-white">
                    {formatCurrency(
                      item.product.price * item.quantity
                    )}
                  </span>
                </div>
              ))}

              <div className="border-t border-slate-700 pt-4">

                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">
                    Subtotal
                  </span>

                  <span className="font-semibold text-white">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-slate-400">
                    Shipping
                  </span>

                  <span className="font-semibold text-white">
                    {shipping === 0
                      ? "Free"
                      : formatCurrency(shipping)}
                  </span>
                </div>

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
              type="submit"
              disabled={placingOrder || cart.length === 0}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ShoppingBag size={18} />

              {placingOrder
                ? "Placing Order..."
                : "Place Order"}
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              Secure checkout | Cash on Delivery
            </p>

          </aside>

        </form>

      </main>
    </div>
  );
}

export default Checkout;
