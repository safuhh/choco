import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { toast } from "react-toastify";

export default function Payment() {
  const [form, setForm] = useState({
    name: "",
    place: "",
    number: "",
    payment: "",
  });
  const [errors, setErrors] = useState({});
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const location = useLocation();
  const singleProduct = location.state?.product; // Check if a product is passed

  useEffect(() => {
    async function fetchCart() {
      if (singleProduct) {
        // Handle single product purchase
        setCartItems([singleProduct]);
        setLoading(false);
      } else if (user) {
        // Handle normal cart
        try {
          const res = await fetch(
            `http://localhost:3000/cart?userId=${user.id || user.email}`
          );
          if (!res.ok) throw new Error("Failed to load cart");
          const data = await res.json();
          setCartItems(data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    }
    fetchCart();
  }, [singleProduct]); // Removed 'user' from dependencies since it's from localStorage

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!form.name.trim() || form.name.length < 3)
      newErrors.name = "Name must be at least 3 characters.";
    if (!form.place.trim()) newErrors.place = "Place is required.";
    if (!/^\d{10}$/.test(form.number))
      newErrors.number = "Enter a valid 10-digit phone number.";
    if (!form.payment) newErrors.payment = "Please select a payment method.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!user) {
      toast.error("Please login first");
      return;
    }

    const deliveryData = {
      userId: user.id || user.email,
      name: form.name,
      place: form.place,
      number: form.number,
      payment: form.payment,
      items: cartItems,
      date: new Date().toISOString(),
    };

    try {
      // 1. Post the delivery/order data and check for success
      const deliveryRes = await fetch("http://localhost:3000/delivery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(deliveryData),
      });

      // *** CRITICAL FIX: Ensure the order was placed successfully ***
      if (!deliveryRes.ok) {
        // Read the error message if possible for better debugging
        const errorDetail = await deliveryRes.text();
        throw new Error(`Order placement failed: ${errorDetail}`);
      }

      // 2. Clear user's cart ONLY if it's not a single product purchase
      if (!singleProduct) {
        await Promise.all(
          cartItems.map((item) =>
            fetch(`http://localhost:3000/cart/${item.id}`, { method: "DELETE" })
          )
        );
      }

      toast.success("Thank you! Your order has been placed.");
      navigate("/");
    } catch (err) {
      console.error(err);
      // Use a more specific message based on the error
      toast.error(err.message || "Payment failed, please try again!");
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-white">Loading cart...</p>;

  if (!user)
    return (
      <p className="text-center mt-10 text-red-400">Please login first</p>
    );

  if (cartItems.length === 0)
    return (
      <p className="text-center mt-10 text-gray-300">Your cart is empty</p>
    );

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <Navbar/>
      <div className="absolute inset-0 bg-linear-to-tr from-[#3e2723] via-[#4a2e23] to-[#d6b38a] opacity-90"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-20 mix-blend-overlay"></div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/10 backdrop-blur-lg border border-[#f0c48b]/30 shadow-2xl rounded-3xl p-8 w-full max-w-md text-white"
      >
        <h2 className="text-3xl font-semibold text-center mb-8 text-[#f0c48b] tracking-wide">
          Secure Payment
        </h2>

        {["name", "place", "number"].map((field) => (
          <div className="mb-5" key={field}>
            <input
              type="text"
              name={field}
              placeholder={
                field === "name"
                  ? "Full Name"
                  : field === "place"
                  ? "Delivery Place"
                  : "Phone Number"
              }
              value={form[field]}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#1a120f]/40 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#f0c48b] outline-none transition-all"
            />
            {errors[field] && (
              <p className="text-red-400 text-sm mt-1">{errors[field]}</p>
            )}
          </div>
        ))}

        <div className="mb-6">
          <select
            name="payment"
            value={form.payment}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-[#1a120f]/40 text-white focus:ring-2 focus:ring-[#f0ba8b] outline-none transition-all"
          >
            <option value="">Select Payment Method</option>
            <option value="Credit">Credit / Debit Card</option>
            <option value="UPI">UPI / GPay</option>
            <option value="Cod">Cash on Delivery</option>
          </select>
          {errors.payment && (
            <p className="text-red-400 text-sm mt-1">{errors.payment}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-[#f0c48b] text-[#3e2723] font-medium rounded-full hover:bg-[#e4b878] transition-all duration-300 shadow-lg"
        >
          Pay Now
        </button>
      </form>
    </div>
  );
}