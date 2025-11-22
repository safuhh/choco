import React, { useEffect, useState } from "react";
import { getWishlist, removeFromWishlist, addToCart } from "./Api/api";
import Navbar from "./Navbar";
import { toast } from "react-toastify";
export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;
    async function fetchWishlist() {
      try {
        const data = await getWishlist(user.id || user.email);
        setWishlist(data);
      } catch (err) {
        console.error("Failed to fetch wishlist:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchWishlist();
  }, [user]);

  const handleRemove = async (id) => {
    try {
      await removeFromWishlist(id);
      setWishlist((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Failed to remove item:", err);
      toast.error("Failed to remove item ");
    }
  };

  const handleMoveToCart = async (item) => {
    try {
      await addToCart({
        userId: user.id || user.email,
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: 1,
      });
      await removeFromWishlist(item.id);
      setWishlist((prev) => prev.filter((i) => i.id !== item.id));
      toast.success(`${item.name} moved to your cart `);
    } catch (err) {
      console.error("Failed to move item:", err);
      toast.error("Something went wrong ");
    }
  };

  if (!user)
    return (
      <p className="text-center mt-20 text-gray-300 text-lg">
        Please login to view your wishlist
      </p>
    );

  if (loading)
    return <p className="text-center mt-20 text-gray-400">Loading...</p>;

  if (wishlist.length === 0)
    return (
      <div className="text-center text-gray-400 mt-20 text-lg">
        Your wishlist is empty
      </div>
    );

  return (
    <div className="relative min-h-screen px-6 py-16 overflow-hidden">
      <Navbar/>
      {/* Background Blend */}

      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] mix-blend-overlay opacity-30"></div>
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0000001a] to-[#00000080]"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-[#f4f0ea]">
        <h1 className="text-4xl font-bold mb-10 text-center">Your Wishlist</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-[#3b2b22]/70 rounded-3xl p-5 shadow-xl backdrop-blur-md hover:scale-[1.02] transition-transform duration-300 border border-[#f0c48b]/20"
            >
              <div className="overflow-hidden rounded-2xl mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-60 object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h2 className="text-xl font-semibold text-[#f0c48b] mb-2">
                {item.name}
              </h2>
              <p className="text-lg font-medium text-[#f9e8c6] mb-4">
                ₹{item.price}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleMoveToCart(item)}
                  className="flex-1 py-2 bg-[#f0c48b] text-[#3e2723] rounded-full font-medium hover:bg-[#e4b878] transition-all"
                >
                  Move to Cart
                </button>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="flex-1 py-2 border border-[#ff6b81] text-[#ff6b81] rounded-full font-medium hover:bg-[#ff6b81] hover:text-white transition-all"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
