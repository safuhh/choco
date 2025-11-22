import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, Package, ShoppingCart, LogOut, Users } from "lucide-react";
import logo from "../Image/noo.png";
import { Grid } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navLinkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all
    ${
      isActive
        ? "bg-gray-900 text-white shadow-md"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <aside
      className={`h-screen bg-white shadow-lg flex flex-col transition-all duration-300 sticky top-0 z-50
      ${isOpen ? "w-64" : "w-20"}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* LOGO SECTION */}
      <div className="flex items-center justify-center py-6 relative">
        <h1
          className={`text-xl font-extrabold tracking-wide text-amber-800 font-[Nunito] transition-all duration-300
          ${
            isOpen
              ? "opacity-100 translate-x-0"
              : "opacity-0 absolute -translate-x-10"
          }`}
        >
          Chocovera
        </h1>

        {!isOpen && (
          <div className="w-10 h-10 flex items-center justify-center transition-all ">
            <img
              src={logo}
              alt="Chocovera Logo"
              className="w-10 h-10 object-contain rounded-full"
            />
          </div>
        )}
      </div>

      {/* NAV LINKS */}
      <nav className="flex flex-col gap-3 px-4">
        <NavLink to="/dashboard" className={navLinkClasses}>
          <Grid size={20} /> {/* Replaced Package icon with Grid */}
          {isOpen && <span>Dashboard</span>}
        </NavLink>
        <NavLink to="/" className={navLinkClasses} end>
          <Home size={20} />
          {isOpen && <span>Home</span>}
        </NavLink>

        <NavLink to="/manage" className={navLinkClasses}>
          <ShoppingCart size={20} />
          {isOpen && <span>Orders</span>}
        </NavLink>

        <NavLink to="/view" className={navLinkClasses}>
          <Users size={20} />
          {isOpen && <span>Users</span>}
        </NavLink>

        <NavLink to="/prod" className={navLinkClasses}>
          <Package size={20} />
          {isOpen && <span>Products</span>}
        </NavLink>

        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition mt-4
          ${!isOpen && "justify-center"}`}
        >
          <LogOut size={20} />
          {isOpen && <span>Logout</span>}
        </button>
      </nav>
    </aside>
  );
}
