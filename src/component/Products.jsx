import React, { useEffect, useState } from "react";
import { getProducts } from "./Api/api"; 
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function AllProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getProducts();
      setProducts(data);
    }
    fetchData();
  }, []);

  if (!products.length) {
    return (
      <div className="text-center py-10 text-gray-200">Loading products...</div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Navbar/>
      <h2 className="text-3xl font-bold mb-6 text-center text-amber-200">
        All Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-amber-900 rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-amber-100">
                  {product.name}
                </h3>
                <p className="text-amber-200 mt-1">{product.description}</p>
                <p className="text-xl font-bold mt-2 text-amber-50">
                  ${product.price}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
