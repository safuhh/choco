import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProduct, addToCart, addToWishlist } from "./Api/api";
import Navbar from "./Navbar";
import { toast } from "react-toastify";
export default function Singlepro() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProduct(id);
        if (!data) throw new Error("Product not found");
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const checkLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.error("Please login to continue!");
      navigate("/login");
      return null;
    }
    return user;
  };

  const handleAddToCart = async () => {
    const user = checkLogin();
    if (!user || !product) return;

    try {
      await addToCart({
        userId: user.id || user.email,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images,
        quantity: 1,
      });
      toast.success(`${product.name} added to your cart`);
    } catch (err) {
      console.error("Add to cart failed:", err);
      toast.error("Failed to add item to cart");
    }
  };

  const handleAddToWishlist = async () => {
    const user = checkLogin();
    if (!user || !product) return;

    try {
      await addToWishlist({
        userId: user.id || user.email,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images,
      });
      toast.success(`${product.name} added to your wishlist`);
    } catch (err) {
      console.error("Add to wishlist failed:", err);
      toast.error("Failed to add to wishlist");
    }
  };

  const handleBuyNow = () => {
    const user = checkLogin();
    if (!user || !product) return;

    // ✅ send product to Payment page via state
    navigate("/payment", { state: { product } });
  };

  if (loading) return <p className="text-center mt-10 text-gray-400">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 py-16 overflow-hidden">
      <Navbar/>
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-linear-to-tr from-[#2d2019] via-[#3c2a22] to-[#cba57b] opacity-90"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] mix-blend-overlay opacity-30"></div>

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center text-[#f4f0ea]">
        <div className="relative group">
          <img
            src={product.image}
            alt={product.name}
            className="relative w-full h-[550px] object-cover rounded-3xl shadow-[0_10px_60px_rgba(0,0,0,0.5)] transform transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>

        <div className="flex flex-col space-y-6">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">{product.name}</h1>
          <p className="text-[#e0d5c0] leading-relaxed text-lg">{product.description}</p>
          <div className="text-3xl font-bold text-[#f0c48b]">₹{product.price}</div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button onClick={handleAddToCart} className="flex-1 py-3 bg-[#f0c48b] text-[#3e2723] rounded-full font-medium hover:bg-[#e4b878]">
              Add to Cart
            </button>
            <button onClick={handleBuyNow} className="flex-1 py-3 border border-[#f0c48b] text-[#f0c48b] rounded-full font-medium hover:bg-[#f0c48b] hover:text-[#3e2723]">
              Buy Now
            </button>
            <button onClick={handleAddToWishlist} className="flex-1 py-3 border border-[#ff6b81] text-[#ff6b81] rounded-full font-medium hover:bg-[#ff6b81] hover:text-white">
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
