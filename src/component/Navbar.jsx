import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Search, Menu, X } from "lucide-react";

// Accept search and setSearch as props from the Home component
export default function Navbar({ search, setSearch }) {
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for mobile menu

  const user = JSON.parse(localStorage.getItem("user"));

  // --- Utility for repeated API calls ---
  const fetchData = async (endpoint, setCount) => {
    if (!user) return;
    try {
      const res = await fetch(
        `http://localhost:3000/${endpoint}?userId=${user.id || user.email}`
      );
      const data = await res.json();
      setCount(data.length);
    } catch (err) {
      console.error(`Failed to load ${endpoint} count:`, err);
    }
  };

  // 🛒 Fetch Wishlist Count
  useEffect(() => {
    fetchData("wishlist", setWishlistCount);
    const interval = setInterval(
      () => fetchData("wishlist", setWishlistCount),
      3000
    );
    return () => clearInterval(interval);
  }, [user]);

  // 🛍️ Fetch Cart Count
  useEffect(() => {
    fetchData("cart", setCartCount);
    const interval = setInterval(() => fetchData("cart", setCartCount), 3000);
    return () => clearInterval(interval);
  }, [user]);

  // Custom class for NavLink active/inactive state
  const getNavLinkClass = (
    isActive,
    baseClasses = "text-gray-700 hover:text-amber-900"
  ) =>
    `flex items-center gap-2 rounded-full font-semibold transition-all duration-200 relative ${
      isActive
        ? "text-amber-900 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black"
        : baseClasses
    }`;

  // Classes for links inside the mobile menu
  const getMobileLinkClass = (isActive) =>
    `w-full text-left px-4 py-2 ${
      isActive
        ? "bg-amber-100 text-amber-900 font-bold"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  // List of navigation items
  const navItems = [
    { to: "/products", label: "Products" },
    { to: "/cart", label: "Cart", count: cartCount },
    { to: "/wish", label: "Wishlist", count: wishlistCount },
    { to: "/login", label: "Login" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <header
      className="fixed top-4 left-0 right-0 w-[calc(100%-1rem)] sm:max-w-[1200px] mx-auto z-50 
                       bg-white backdrop-blur-md shadow-lg rounded-full px-2 sm:px-4"
    >
      <div className="flex items-center justify-between h-14 sm:h-auto px-2 sm:px-4 py-3">
        {/* Logo */}
        <div className="flex-shrink-0">
          <NavLink to="/" className="group inline-block overflow-hidden">
            <img
              src="https://chocovera.com/wp-content/uploads/2025/08/logo-chocovera-06-e1754833090223.png"
              alt="Chocovera Logo"
              className="w-24 h-auto sm:w-30 object-contain transition-transform duration-300 ease-out transform group-hover:scale-110 cursor-pointer select-none"
              draggable={false}
            />
          </NavLink>
        </div>

        {/* Search Bar - Visible on large screens */}
        <div className="flex-1 max-w-xs mx-4 hidden sm:block">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-1.5 rounded-full border border-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden sm:flex items-center space-x-2 lg:space-x-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${getNavLinkClass(
                  isActive,
                  "text-gray-700 hover:text-amber-900"
                )} px-3 py-1 text-sm lg:text-base`
              }
            >
              {item.label}
              {item.count > 0 && (
                <span className="absolute -top-1 -right-2 bg-amber-800 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                  {item.count}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Mobile: Menu Button (Search icon removed from main bar) */}
        <div className="flex items-center sm:hidden">
          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 focus:outline-none p-1 rounded hover:bg-gray-100"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu (Transition and Layout) */}
      <div
        className={`sm:hidden absolute top-full left-0 right-0 bg-white shadow-xl z-40 transition-all duration-300 overflow-hidden 
                    ${
                      isMenuOpen
                        ? "max-h-screen border-t border-gray-200 py-2"
                        : "max-h-0"
                    }`}
      >
        <div className="flex flex-col space-y-1">
          {/* Mobile Search Input - MOVED HERE */}
          <div className="flex items-center px-4 mb-2">
            <div className="relative w-full">
              <input
                id="mobile-search-dropdown"
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all shadow-inner"
              />
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
            </div>
          </div>

          {/* Navigation Links */}
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setIsMenuOpen(false)} // Close menu on link click
              className={({ isActive }) => getMobileLinkClass(isActive)}
            >
              <div className="flex justify-between items-center pr-2">
                <span>{item.label}</span>
                {item.count > 0 && (
                  <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-0.5 rounded-full">
                    {item.count}
                  </span>
                )}
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}
