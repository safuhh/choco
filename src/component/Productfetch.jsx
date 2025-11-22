import { useEffect, useState } from "react";
import { getProducts } from "./Api/api";
import { Link } from "react-router-dom";

export default function ProductCarousel() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getProducts();
      setProducts(data);
    }
    fetchData();
  }, []);

  return (
    <div className="px-4 py-10 max-w-[1200px] mx-auto">
      <h1 className="text-6xl font-[Gloock] text-center text-amber-500 tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] mb-8">
        ChocoHaven
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.slice(0, 4).map((p) => (
          <div
            key={p.id}
            className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer group perspective transition-transform duration-700 transform hover:scale-105 hover:-translate-y-1"
          >
            <div className="relative w-full h-48 sm:h-56 md:h-60 overflow-hidden transition-transform duration-500 transform-gpu group-hover:rotate-y-2 group-hover:rotate-x-1">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover rounded-2xl shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-20 group-hover:opacity-70 transition duration-700 rounded-2xl animate-shimmer"></div>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between bg-gray-900/30 backdrop-blur-sm rounded-b-2xl border border-transparent group-hover:border-white transition-all duration-500">
              <h2 className="text-lg sm:text-xl font-semibold text-white mb-2">
                {p.name}
              </h2>
              <p className="text-amber-400 font-bold text-lg sm:text-xl mb-4">
                ₹{p.price}
              </p>
              <Link
                to={`/product/${p.id}`}
                className="mt-auto bg-black text-white text-center py-2 rounded-lg hover:bg-amber-900 transition-colors duration-300 font-medium"
              >
                Catch It
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
   