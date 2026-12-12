
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  IndianRupee,
  Clock,
  LogOut,
  RefreshCw,
  AlertTriangle,
  ShoppingBag
} from "lucide-react";
import api from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsResponse, ordersResponse] = await Promise.all([
        api.get("/admin/dashboard"),
        api.get("/admin/recent-orders"),
      ]);

      setStats(statsResponse.data.stats);
      setOrders(ordersResponse.data.orders || []);
    } catch (err) {
      console.error("Dashboard error:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || user?.role !== "admin") {
      navigate("/login");
      return;
    }

    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const statCards = [
    {
      title: "Total Products",
      value: stats?.totalProducts ?? 0,
      icon: Package,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders ?? 0,
      icon: ShoppingCart,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Total Customers",
      value: stats?.totalCustomers ?? 0,
      icon: Users,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats?.totalRevenue),
      icon: IndianRupee,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="border-b bg-white px-5 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/admin" className="text-2xl font-extrabold">
            Mini<span className="text-orange-500">Store.</span>
            <span className="ml-2 text-sm font-medium text-slate-400">
              Admin
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <button
              onClick={fetchDashboard}
              className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-500"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">

        {/* Page heading */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-orange-500">
            <LayoutDashboard size={17} />
            Admin Panel
          </div>

          <h1 className="mt-2 text-3xl font-extrabold">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Monitor your store's products, orders and customers.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <h2 className="mt-5 text-2xl font-extrabold">
                  {card.value}
                </h2>
              </div>
            );
          })}
        </div>

{/*Admin Order*/}
        <div className="mt-8 flex flex-wrap gap-4">
  <Link
    to="/admin/products"
    className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white"
  >
    <Package size={18} />
    Manage Products
  </Link>

  <Link
    to="/admin/orders"
    className="flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white"
  >
    <ShoppingBag size={18} />
    Manage Orders
  </Link>
</div>

        {/* Alerts */}
        <div className="mt-7 grid gap-5 sm:grid-cols-2">

          <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-yellow-50 p-3 text-yellow-600">
              <Clock size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Pending Orders
              </p>
              <p className="mt-1 text-2xl font-extrabold">
                {stats?.pendingOrders ?? 0}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <AlertTriangle size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Low Stock Products
              </p>
              <p className="mt-1 text-2xl font-extrabold">
                {stats?.lowStockProducts ?? 0}
              </p>
            </div>
          </div>

        </div>

        {/* Recent Orders */}
        <section className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="flex items-center justify-between border-b px-6 py-5">
            <div>
              <h2 className="text-xl font-extrabold">
                Recent Orders
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest customer orders
              </p>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No orders found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">

                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Payment</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Date</th>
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
                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold capitalize text-orange-600">
                          {order.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
