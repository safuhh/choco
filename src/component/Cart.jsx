import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?.email;

  // Fetch cart
  useEffect(() => {
    async function fetchCart() {
      if (!userId) return;
      try {
        const res = await fetch(`http://localhost:3000/cart?userId=${userId}`);
        if (!res.ok) throw new Error("Failed to load cart");
        const data = await res.json();
        setCart(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCart();
  }, [userId]);

  // Quantity update handler
  const updateQty = async (id, newQty) => {
    if (newQty < 1) return;

    try {
      await fetch(`http://localhost:3000/cart/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQty }),
      });

      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: newQty } : item
        )
      );
    } catch (err) {
      console.error("Failed to update quantity:", err);
    }
  };

  // Delete item
  const deleteItem = async (id) => {
    try {
      await fetch(`http://localhost:3000/cart/${id}`, { method: "DELETE" });
      setCart((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Failed to delete item:", err);
    }
  };

  // Checkout
  const handleCheckout = async () => {
    try {
      await fetch("http://localhost:3000/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, cart }),
      });

      navigate("/payment");
    } catch (err) {
      console.error("Checkout failed:", err);
    }
  };

  if (!userId)
    return (
      <p className="text-center mt-10 text-red-400">Please login first</p>
    );
  if (loading)
    return <p className="text-center mt-10 text-white">Loading cart...</p>;
  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (cart.length === 0)
    return (
      <p className="text-center mt-10 text-gray-300">Your cart is empty</p>
    );

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 text-white">
      <Navbar />
      <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>

      <div className="space-y-5">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-[#1f1f1f] border border-gray-700 p-4 rounded-xl shadow-md"
          >
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-lg"
            />

            {/* Info */}
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-amber-300 font-medium">₹{item.price}</p>

              {/* Quantity buttons */}
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => updateQty(item.id, item.quantity - 1)}
                  className="p-1 bg-gray-700 hover:bg-gray-600 rounded"
                >
                  <Minus size={16} />
                </button>

                <span className="text-lg">{item.quantity}</span>

                <button
                  onClick={() => updateQty(item.id, item.quantity + 1)}
                  className="p-1 bg-gray-700 hover:bg-gray-600 rounded"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Delete */}
            <button
              onClick={() => deleteItem(item.id)}
              className="text-red-400 hover:text-red-600"
            >
              <Trash2 size={22} />
            </button>
          </div>
        ))}
      </div>

      {/* Total + Checkout */}
      <div className="mt-8 text-center">
        <h2 className="text-2xl font-bold text-amber-400">
          Total: ₹{total.toFixed(2)}
        </h2>
        <button
          onClick={handleCheckout}
          className="mt-4 bg-amber-600 hover:bg-green-600 px-6 py-3 rounded-xl font-semibold"
        >
          Tap & Go
        </button>
      </div>
    </div>
  );
}
