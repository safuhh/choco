import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({ name: "", email: "" });
  const [editMode, setEditMode] = useState(false);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const [openOrder, setOpenOrder] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const fetchOrders = async () => {
    if (!user.email) return;
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:3000/delivery?userEmail=${encodeURIComponent(user.email)}`
      );
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error loading orders:", err);
      setOrders([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.email]);

  const openDetails = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/delivery/${id}`);
      const data = await res.json();
      setOpenOrder(data);
    } catch (err) {
      console.error("Error fetching order details:", err);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const statusColor = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "delivered") return "ring-green-500/50 text-green-400";
    if (s === "cancelled" || s === "canceled") return "ring-red-500/50 text-red-400";
    return "ring-yellow-500/50 text-yellow-300";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div
      className="min-h-screen text-white font-sans"
      style={{ background: "linear-gradient(180deg, #5a2b07 0%, #2c1a12 100%)" }}
    >
      {/* PROFILE BANNER */}
      <div className="bg-black/40 border-b border-neutral-800 p-8 shadow-xl backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-6">
          <div className="flex flex-col">
            <p className="text-sm text-yellow-400 uppercase tracking-widest font-medium">
              Your Profile
            </p>
            <h1 className="text-4xl font-extrabold text-white mt-1">{user.name || "Guest"}</h1>
            <p className="text-md text-neutral-300 font-medium mt-1">{user.email || "-"}</p>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => setEditMode(true)}
              className="bg-yellow-700 hover:bg-yellow-600 py-2 px-5 rounded-lg font-semibold transition shadow-lg text-white"
            >
              Edit Name
            </button>
            <button
              onClick={logout}
              className="bg-neutral-800 hover:bg-neutral-700 py-2 px-5 rounded-lg font-semibold transition text-neutral-200"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* EDIT PROFILE MODAL */}
      {editMode && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-900/90 p-6 rounded-xl w-full max-w-sm border border-neutral-700 shadow-2xl">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">Update Profile</h2>

            <input
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 mb-4 outline-none"
              placeholder="Your Name"
            />

            <div className="flex gap-3">
              <button
                onClick={() => {
                  localStorage.setItem("user", JSON.stringify(user));
                  setEditMode(false);
                }}
                className="flex-1 bg-yellow-700 hover:bg-yellow-600 py-3 rounded-lg font-bold transition shadow-md"
              >
                Save
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="flex-1 bg-transparent border border-neutral-700 text-neutral-300 hover:bg-neutral-800 py-3 rounded-lg transition font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ORDERS SECTION */}
      <div className="max-w-7xl mx-auto p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Order History</h2>
          <div className="text-sm text-neutral-400">
            <button
              onClick={fetchOrders}
              className="bg-neutral-800 hover:bg-neutral-700 px-3 py-2 rounded-md transition"
            >
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-lg text-neutral-300">Loading your order history...</p>
        ) : orders.length === 0 ? (
          <div className="bg-neutral-900/30 p-10 rounded-xl text-center border border-neutral-700 shadow-md backdrop-blur-sm">
            <p className="text-xl text-neutral-300">No orders found. Start shopping today!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => {
              const first = o.products?.[0];
              const orderStatusClass = statusColor(o.status);

              return (
                <div
                  key={o.id}
                  onClick={() => openDetails(o.id)}
                  className="bg-neutral-900/40 border border-neutral-700 rounded-xl p-4 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-neutral-900/60 transition cursor-pointer"
                >
                  {/* Left: product info */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-14 h-14 bg-neutral-800 rounded-lg flex items-center justify-center text-yellow-400 text-xl font-bold shadow-inner select-none">
                      {first?.name ? first.name.charAt(0).toUpperCase() : "P"}
                    </div>

                    <div className="min-w-0">
                      <p className="text-lg font-semibold text-white truncate">
                        {first?.name || "Product"}
                        {o.products?.length > 1 && (
                          <span className="text-sm text-neutral-400 ml-2">+{o.products.length - 1} more</span>
                        )}
                      </p>
                      <p className="text-xs text-neutral-400 mt-1 truncate">
                        #{o.id} • {formatDate(o.orderDate)}
                      </p>
                    </div>
                  </div>

                  {/* Right: price + status */}
                  <div className="flex flex-row md:flex-col justify-end items-end gap-2 text-right min-w-[120px]">
                    <p className="text-yellow-400 font-bold text-xl">₹{o.totalPay}</p>
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ring-1 ${orderStatusClass}`}>
                      {o.status ? o.status.toUpperCase() : "PENDING"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ORDER DETAILS MODAL */}
      {openOrder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-900/95 border border-neutral-700 p-6 rounded-xl w-full max-w-lg shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-yellow-400">Order Summary</h3>
                <p className="text-xs text-neutral-400 mt-1">Order #{openOrder.id}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setOpenOrder(null)}
                  className="text-neutral-300 hover:text-white text-3xl font-light"
                  aria-label="Close"
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-3 mb-4 text-sm">
              <p className="text-neutral-300 font-medium">Status:</p>
              <p className="text-right">
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ring-1 ${statusColor(openOrder.status)} ring-opacity-100`}>
                  {openOrder.status ? openOrder.status.toUpperCase() : "PENDING"}
                </span>
              </p>

              <p className="text-neutral-300 font-medium">Ordered On:</p>
              <p className="text-right text-white">{formatDate(openOrder.orderDate)}</p>

              <p className="text-neutral-300 font-medium">Est. Delivery:</p>
              <p className="text-right text-white">{formatDate(openOrder.deliveryDate)}</p>
            </div>

            <h4 className="text-lg font-semibold border-b border-neutral-800 text-neutral-300 pb-2 mt-3 mb-3">Items Purchased</h4>

            <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
              {openOrder.products?.map((p, idx) => (
                <div key={idx} className="bg-neutral-800/40 p-3 rounded flex justify-between items-center border border-neutral-800">
                  <div className="min-w-0">
                    <p className="font-medium text-white truncate">{p.name}</p>
                    <p className="text-xs text-neutral-400 mt-1">Unit Price: ₹{p.price}</p>
                  </div>
                  <p className="text-sm font-semibold text-yellow-400">
                    <span className="text-neutral-300 font-normal">Qty:</span> {p.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-right mt-6 pt-3 border-t border-neutral-800">
              <span className="text-xl font-bold text-neutral-300">
                Total Paid: <span className="text-yellow-400">₹{openOrder.totalPay}</span>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => setOpenOrder(null)}
                className="w-full bg-yellow-700 hover:bg-yellow-600 py-2 rounded font-semibold transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  // example: open tracking page or start cancellation flow
                  if (openOrder.status?.toLowerCase() === "delivered") {
                    toast.success("Order already delivered.");
                  } else {
                    toast.error("Feature: track/cancel (implement as needed).");
                  }
                }}
                className="w-full bg-neutral-800 hover:bg-neutral-700 py-2 rounded font-medium transition text-neutral-200"
              >
                Track / Manage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
