import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import ChocoGrid from "./ChocoGrid";
import Productfetch from "./Productfetch";
import Chocovera from "./Chocovera";
import Footer from "./Footer";
import logo from "../Image/inn.png";
import Navbar from "./Navbar";

export default function Home() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  // Fetch products
  useEffect(() => {
    async function getProducts() {
      try {
        const res = await fetch("http://localhost:3000/products");
        const data = await res.json();

        setProducts(data);
        setFiltered(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }
    getProducts();
  }, []);

  // Search filter logic
  useEffect(() => {
    if (!search) {
      setFiltered(products); // reset
      return;
    }

    const result = products.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );

    setFiltered(result);
  }, [search, products]);


  return (
    <div className="min-h-screen flex flex-col pt-4 sm:pt-0">
      {/* Navbar with search props */}
      <Navbar search={search} setSearch={setSearch} />

      {/* Hero & Title only when NOT searching */}
      {!search && (
        <>
          <main className="flex items-center justify-center relative mb-10 sm:mb-[150px] h-[300px] sm:min-h-screen">
            <img
              src={logo}
              alt="Background"
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
          </main>

          <h1 className="text-3xl sm:text-5xl font-bold text-center mb-10 mx-4 sm:mx-0 bg-linear-to-r from-amber-700 to-yellow-500 bg-clip-text text-transparent tracking-widest">
            أصالة كنافة
          </h1>
        </>
      )}

      {/* SEARCH RESULTS ALWAYS AT TOP */}
      {search ? (
        <div className="w-full px-4 md:w-[90%] md:mx-auto mt-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-center mb-6 text-white">
            Results for: "{search}"
          </h2>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {filtered.map((item) => (
                <NavLink
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="bg-white rounded-lg shadow p-2 sm:p-4 hover:scale-105 transition block"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-32 sm:h-48 object-cover rounded mb-2 sm:mb-3"
                  />

                  <h3 className="font-semibold text-base sm:text-lg text-gray-900 truncate">
                    {item.name}
                  </h3>

                  <p className="text-gray-700 text-sm sm:text-base">
                    ${item.price}
                  </p>
                </NavLink>
              ))}
            </div>
          ) : (
            <p className="text-center text-white mt-4">
              No matching products found.
            </p>
          )}
        </div>
      ) : (
        <>
          {/* ONLY show these when no search */}
          <ChocoGrid />
          <Productfetch />
        </>
      )}

      <Chocovera />
      <Footer />
    </div>
  );
}
