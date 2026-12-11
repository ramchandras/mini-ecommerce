
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  RefreshCw,
  Package,
  Eye,
  X,
  ShoppingBag,
} from "lucide-react";
import api from "../services/api";

const statuses = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      // Admin orders endpoint
      const response = await api.get("/orders/admin/all");

      setOrders(response.data.orders || []);
    } catch (err) {
      console.error("Orders loading error:", err);

      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        navigate("/login");
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!localStorage.getItem("token") || user?.role !== "admin") {
      navigate("/login");
      return;
    }

    fetchOrders();
  }, [navigate]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");
      setSuccess("");

      await api.put(`/orders/admin/${orderId}/status`, {
        status: newStatus,
      });

      setSuccess(
        `Order status updated to ${newStatus}. Customer notification was requested.`
      );

      await fetchOrders();

      if (selectedOrder?._id === orderId) {
        const refreshed = await api.get("/orders/admin/all");
        const updatedOrder = (refreshed.data.orders || []).find(
          (order) => order._id === orderId
        );
        setSelectedOrder(updatedOrder || null);
      }
    } catch (err) {
      console.error("Status update error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to update order status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const statusStyle = (status) => {
    const styles = {
      pending: "bg-yellow-50 text-yellow-700",
      confirmed: "bg-blue-50 text-blue-700",
      shipped: "bg-purple-50 text-purple-700",
      delivered: "bg-green-50 text-green-700",
      cancelled: "bg-red-50 text-red-700",
    };

    return styles[status] || "bg-slate-100 text-slate-600";
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="border-b bg-white px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/admin" className="text-2xl font-extrabold">
            Mini<span className="text-orange-500">Store.</span>
            <span className="ml-2 text-sm font-medium text-slate-400">
              Admin
            </span>
          </Link>

          <Link
            to="/admin"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-orange-500"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">

        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-orange-500">
              <ShoppingBag size={17} />
              Order Management
            </div>

            <h1 className="mt-2 text-3xl font-extrabold">
              Manage Orders
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              View customer orders and manage delivery status.
            </p>
          </div>

          <button
            onClick={fetchOrders}
            className="flex items-center justify-center gap-2 rounded-xl border bg-white px-5 py-3 text-sm font-semibold hover:bg-slate-100"
          >
            <RefreshCw size={17} />
            Refresh Orders
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {/* Orders table */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b px-6 py-5">
            <h2 className="text-xl font-extrabold">All Orders</h2>
            <p className="mt-1 text-sm text-slate-500">
              {orders.length} order(s) found
            </p>
          </div>

          {loading ? (
            <p className="p-10 text-center text-slate-500">
              Loading orders...
            </p>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center">
              <Package
                size={38}
                className="mx-auto text-slate-300"
              />
              <p className="mt-3 font-semibold">No orders found</p>
              <p className="mt-1 text-sm text-slate-500">
                Customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Payment</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-semibold">
                        #{order._id.slice(-8)}
                      </td>

                      <td className="px-6 py-4">
                        <p className="font-semibold">
                          {order.user?.name || "Customer"}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {order.user?.email || ""}
                        </p>
                      </td>

                      <td className="px-6 py-4 font-semibold">
                        {formatCurrency(order.totalAmount)}
                      </td>

                      <td className="px-6 py-4">
                        {order.paymentMethod || "COD"}
                      </td>

                      <td className="px-6 py-4">
                        <select
                          value={order.status}
                          disabled={updatingId === order._id}
                          onChange={(e) =>
                            updateStatus(order._id, e.target.value)
                          }
                          className={`rounded-full border-0 px-3 py-2 text-xs font-semibold capitalize outline-none ${statusStyle(
                            order.status
                          )}`}
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString(
                          "en-IN"
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold hover:bg-orange-50 hover:text-orange-600"
                        >
                          <Eye size={15} />
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Order details modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl">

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
                className="rounded-lg p-2 hover:bg-slate-100"
                aria-label="Close order details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-6">

              <div>
                <h3 className="mb-3 font-bold">Customer Information</h3>
                <p className="text-sm text-slate-600">
                  {selectedOrder.user?.name || "Customer"}
                </p>
                <p className="text-sm text-slate-500">
                  {selectedOrder.user?.email || ""}
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-bold">Delivery Address</h3>
                <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  <p>
                    {selectedOrder.shippingAddress?.fullName}
                  </p>
                  <p>
                    {selectedOrder.shippingAddress?.phone}
                  </p>
                  <p>
                    {selectedOrder.shippingAddress?.address}
                  </p>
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

              <div>
                <h3 className="mb-3 font-bold">Ordered Items</h3>

                <div className="space-y-3">
                  {(selectedOrder.items || []).map((item, index) => (
                    <div
                      key={item._id || index}
                      className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-4"
                    >
                      <div>
                        <p className="font-semibold">
                          {item.product?.name || "Product"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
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
              </div>

              <div className="flex items-center justify-between border-t pt-5">
                <span className="font-bold">Order Total</span>
                <span className="text-xl font-extrabold text-orange-600">
                  {formatCurrency(selectedOrder.totalAmount)}
                </span>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold">Order Status</p>
                <select
                  value={selectedOrder.status}
                  disabled={updatingId === selectedOrder._id}
                  onChange={(e) =>
                    updateStatus(selectedOrder._id, e.target.value)
                  }
                  className={`w-full rounded-xl border px-4 py-3 text-sm font-semibold capitalize outline-none ${statusStyle(
                    selectedOrder.status
                  )}`}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
