// ViewAllOrders.jsx
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import {
  Truck,
  Package,
  Mail,
  Loader,
  RefreshCw,
  XCircle,
  ShoppingBag,
} from "lucide-react";

const statusColors = {
  pending: "text-yellow-700 bg-yellow-100 border border-yellow-300",
  delivered: "text-green-700 bg-green-100 border border-green-300",
  shipped: "text-indigo-700 bg-indigo-100 border border-indigo-300",
  cancelled: "text-red-700 bg-red-100 border border-red-300",
};

export default function ViewAllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const [updatingId, setUpdatingId] = useState(null); // which order is being updated

  useEffect(() => {
    loadOrders();
  }, []);

  const fetchJson = async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn("Fetch failed:", url, err.message);
      return [];
    }
  };

  const normalizeProducts = (order) => {
    const items = order.products || order.items || [];
    return Array.isArray(items)
      ? items.map((p, idx) => ({
          id: p.id ?? `idx-${idx}`,
          name: p.name ?? "Unknown",
          quantity: p.quantity ?? 1,
          price: p.price ?? 0,
          image: p.image ?? null,
        }))
      : [];
  };

  const loadOrders = async () => {
    setLoading(true);
    setErrMsg("");

    try {
      const deliveries = await fetchJson("http://localhost:3000/delivery");
      const users = await fetchJson("http://localhost:3000/users");

      const usersMap = {};
      users.forEach((u) => {
        if (u.id !== undefined) usersMap[u.id] = u;
      });

      const processed = (deliveries || []).map((order) => {
        const user = usersMap[order.userId] || {};
        const products = normalizeProducts(order);
        const totalPay = products.reduce(
          (sum, p) => sum + (Number(p.price) || 0) * (Number(p.quantity) || 1),
          0
        );

        return {
          ...order,
          userEmail: user.email || "unknown@example.com",
          products,
          totalPay,
          status: (order.status || "pending").toLowerCase(),
          deliveryName: order.name || "",
          deliveryPlace: order.place || "",
        };
      });

      setOrders(processed);
    } catch (err) {
      console.error(err);
      setErrMsg("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (order, newStatus) => {
    // Guard: if status already same, do nothing
    if (!order || order.status === newStatus.toLowerCase()) return;

    setUpdatingId(order.id);

    // Optimistic UI update:
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: newStatus.toLowerCase() } : o))
    );

    try {
      const res = await fetch(`http://localhost:3000/delivery/${order.id}`, {
        method: "PUT", // keep PUT if your server expects full replace
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...order, status: newStatus.toLowerCase() }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      // Optionally we could read returned order and merge.
      // const updated = await res.json();
      // setOrders(prev => prev.map(o => o.id === order.id ? {...o, ...updated} : o));
    } catch (err) {
      console.error("Failed to update order:", err);
      // rollback optimistic update on failure
      setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status: order.status } : o)));
      setErrMsg("Failed to update order status. Check console for details.");
    } finally {
      setUpdatingId(null);
    }
  };

  const renderProducts = (products) => {
    if (!products || products.length === 0)
      return <div className="text-gray-400 italic text-sm">No items</div>;

    return (
      <div className="flex flex-col space-y-1 text-sm text-gray-800 max-w-xs">
        {products.slice(0, 20).map((p, idx) => (
          <div key={p.id ?? idx} className="flex items-center">
            {p.image ? (
              <img
                src={p.image}
                alt={p.name}
                className="w-5 h-5 object-cover rounded-full mr-2 border"
              />
            ) : (
              <ShoppingBag className="w-4 h-4 mr-2 text-indigo-600" />
            )}
            <span className="font-medium truncate">{p.name}</span>
            <span className="ml-2 text-gray-500">x{p.quantity}</span>
          </div>
        ))}
        {products.length > 20 && (
          <span className="text-gray-500 italic text-xs">
            +{products.length - 20} more items...
          </span>
        )}
      </div>
    );
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader className="w-10 h-10 animate-spin text-indigo-600" />
      </div>
    );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8">
        <div className="flex justify-between items-center mb-6 border-b pb-3">
          <h2 className="text-xl md:text-2xl font-bold">Order History</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={loadOrders}
              className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 py-2 px-3 border rounded-lg"
            >
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </button>
          </div>
        </div>

        {errMsg && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center mb-6">
            <XCircle className="w-5 h-5 mr-2" />
            <span>{errMsg}</span>
          </div>
        )}

        {/* MOBILE VERSION */}
        <div className="md:hidden flex flex-col space-y-4">
          {orders.map((order) => {
            const statusClass = statusColors[order.status] ?? "";
            return (
              <div key={order.id} className="bg-white p-4 rounded-xl shadow border">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 text-lg">Order #{order.id}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusClass}`}>
                    {order.status}
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-sm text-gray-700">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-indigo-600" />
                    <span>{order.userEmail}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-indigo-600" />
                    <span>{order.deliveryName}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-indigo-600" />
                    <span>{order.deliveryPlace}</span>
                  </div>

                  <div>
                    <p className="font-semibold">Products:</p>
                    {renderProducts(order.products)}
                  </div>

                  <p className="text-green-700 font-bold text-lg">₹{order.totalPay.toFixed(2)}</p>
                </div>

                {/* ACTION SELECT (mobile-friendly) */}
                <div className="mt-4">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order, e.target.value)}
                    className="w-full py-2 px-3 rounded-lg border"
                    disabled={updatingId === order.id}
                  >
                    <option value="pending">Mark Pending</option>
                    <option value="shipped">Mark Shipped</option>
                    <option value="delivered">Mark Delivered</option>
                    <option value="cancelled">Cancel Order</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block bg-white rounded-xl shadow border mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold">ID</th>
                <th className="py-3 px-4 text-left text-xs font-semibold">Customer</th>
                <th className="py-3 px-4 text-left text-xs font-semibold">Delivery Name</th>
                <th className="py-3 px-4 text-left text-xs font-semibold">Delivery Place</th>
                <th className="py-3 px-4 text-left text-xs font-semibold">Products</th>
                <th className="py-3 px-4 text-left text-xs font-semibold">Total</th>
                <th className="py-3 px-4 text-left text-xs font-semibold">Status</th>
                <th className="py-3 px-4 text-left text-xs font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {orders.map((order) => {
                const statusClass = statusColors[order.status] ?? "";
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="py-4 px-4">{order.id}</td>

                    <td className="py-4 px-4 flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-indigo-600" />
                      <span>{order.userEmail}</span>
                    </td>

                    <td className="py-4 px-4">{order.deliveryName}</td>
                    <td className="py-4 px-4">{order.deliveryPlace}</td>

                    <td className="py-4 px-4">{renderProducts(order.products)}</td>

                    <td className="py-4 px-4 font-bold text-green-700">₹{order.totalPay.toFixed(2)}</td>

                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusClass}`}>
                        {order.status}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <select
                          value={order.status}
                          onChange={(e) => updateStatus(order, e.target.value)}
                          className="py-2 px-3 rounded-lg border"
                          disabled={updatingId === order.id}
                        >
                          <option value="pending">Pending</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        {updatingId === order.id ? (
                          <div className="text-sm text-gray-500">Updating...</div>
                        ) : (
                          <button
                            onClick={() => loadOrders()}
                            className="text-sm text-indigo-600 hover:text-indigo-800"
                          >
                            Refresh
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
