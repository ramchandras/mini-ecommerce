
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Package, ShoppingBag, Eye } from "lucide-react";
import api from "../services/api";

const statusStyles = {
  pending: "bg-yellow-50 text-yellow-700",
  confirmed: "bg-blue-50 text-blue-700",
  shipped: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!localStorage.getItem("token")) {
        navigate("/login");
        return;
      }

      try {
        const response = await api.get("/orders/my-orders");
        setOrders(response.data.orders || []);
      } catch (err) {
        console.error("My orders error:", err);

        if (
          err.response?.status === 401 ||
          err.response?.status === 403
        ) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        setError(
          err.response?.data?.message ||
            "Unable to load your orders. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white px-5 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold">
            Mini<span className="text-orange-500">Store.</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-orange-500"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-orange-500">
            <ShoppingBag size={18} />
            Your Account
          </div>

          <h1 className="mt-2 text-3xl font-extrabold">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View your purchases and track your order status.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
            Loading your orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <Package size={45} className="mx-auto text-slate-300" />

            <h2 className="mt-4 text-xl font-bold">
              No orders yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Your orders will appear here after you make a purchase.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="border-b px-6 py-5">
              <h2 className="text-xl font-extrabold">
                Order History
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {orders.length} order(s)
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Items</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-semibold">
                        #{order._id.slice(-8)}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {formatDate(order.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        {order.items?.reduce(
                          (total, item) => total + Number(item.quantity || 0),
                          0
                        ) || 0}{" "}
                        item(s)
                      </td>

                      <td className="px-6 py-4 font-bold">
                        {formatCurrency(order.totalAmount)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-2 text-xs font-semibold capitalize ${
                            statusStyles[order.status] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold hover:bg-orange-50 hover:text-orange-600"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* Order details */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-6">
              <div>
                <h2 className="text-xl font-extrabold">
                  Order Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  #{selectedOrder._id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3 className="mb-3 font-bold">Ordered Items</h3>

                {(selectedOrder.items || []).map((item, index) => (
                  <div
                    key={item._id || index}
                    className="flex justify-between gap-4 border-b py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold">
                        {item.product?.name || "Product"}
                      </p>

                      <p className="mt-1 text-slate-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-bold">
                      {formatCurrency(
                        Number(item.price) * Number(item.quantity)
                      )}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="mb-2 font-bold">Delivery Address</h3>

                <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  <p>{selectedOrder.shippingAddress?.fullName}</p>
                  <p>{selectedOrder.shippingAddress?.phone}</p>
                  <p>{selectedOrder.shippingAddress?.address}</p>
                  <p>
                    {[
                      selectedOrder.shippingAddress?.city,
                      selectedOrder.shippingAddress?.state,
                      selectedOrder.shippingAddress?.postalCode,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <span className="font-bold">Total Amount</span>
                <span className="text-xl font-extrabold text-orange-600">
                  {formatCurrency(selectedOrder.totalAmount)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-semibold">Order Status</span>
                <span
                  className={`rounded-full px-3 py-2 text-xs font-bold capitalize ${
                    statusStyles[selectedOrder.status] ||
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  {selectedOrder.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyOrders;
