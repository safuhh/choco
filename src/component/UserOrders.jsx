import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Replace with your real user ID (or get from auth context)
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/delivery?userId=${userId}`);
        setOrders(res.data);
      } catch (err) {
        setError("Failed to fetch orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  if (loading) return <p className="text-center py-6">Loading your orders...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Your Orders</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">You haven’t ordered anything yet.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-4 border rounded-xl hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-medium">
                  Order #{order.id || order.orderId}
                </h3>
                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-gray-600">Product: {order.productName}</p>
              <p className="text-gray-600">Payment: ₹{order.totalPay}</p>
              <p className="text-gray-600">Payment Method: {order.paymentMethod}</p>
              <p className="text-gray-600">
                Delivery Date:{" "}
                {order.deliveryDate ? order.deliveryDate : "Not assigned yet"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
