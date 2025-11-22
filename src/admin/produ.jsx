import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Sidebar from "./Sidebar";

const API_URL = "http://localhost:3000/products";

export default function Produ() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm({ ...form, image: reader.result });
    reader.readAsDataURL(file);
  };

  const handleAdd = async () => {
    if (!form.name || !form.price)
      return toast.error("Name and price required");

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm({ name: "", price: "", description: "", image: "" });
      fetchProducts();
    } catch (error) {
      console.error("Failed to add product:", error);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image || "",
    });
  };

  const handleUpdate = async () => {
    if (!editingId) return;

    try {
      await fetch(`${API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditingId(null);
      setForm({ name: "", price: "", description: "", image: "" });
      fetchProducts();
    } catch (error) {
      console.error("Failed to update product:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchProducts();
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">

      <button
        className="lg:hidden bg-gray-900 text-white px-4 py-3 shadow-md"
        onClick={() => setMobileMenu(true)}
      >
        ☰ Menu
      </button>

      <div
        className={`
          fixed lg:static top-0 left-0 h-full z-50 bg-white
          transform lg:transform-none transition-transform duration-300
          ${mobileMenu ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <Sidebar />
        <button
          className="lg:hidden absolute top-3 right-3 text-gray-700 text-xl"
          onClick={() => setMobileMenu(false)}                   
        >
          ✕
        </button>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-800 text-center">
          Product Manager
        </h1>

        {/* FORM */}
        <div className="mb-8 p-4 sm:p-6 border rounded-lg shadow-sm bg-gray-50">
          <h2 className="text-lg sm:text-xl font-medium mb-4 text-gray-600">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
              className="border p-3 rounded w-full text-sm focus:ring focus:ring-blue-200"
            />

            <input
              type="text"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="border p-3 rounded w-full text-sm focus:ring focus:ring-blue-200"
            />

            <input
              type="text"
              name="description"
              placeholder="Description (Optional)"
              value={form.description}
              onChange={handleChange}
              className="border p-3 rounded w-full sm:col-span-2 text-sm focus:ring focus:ring-blue-200"
            />

            {/* IMAGE + PREVIEW */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:col-span-2">
              <input
                type="file"
                onChange={handleImageChange}
                className="p-2 bg-white border rounded w-full"
              />

              {form.image && (
                <img
                  src={form.image}
                  className="h-16 w-16 object-cover rounded-md border self-center"
                />
              )}
            </div>
          </div>

          <div className="mt-6">
            {editingId ? (
              <button
                onClick={handleUpdate}
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700"
              >
                Update Product
              </button>
            ) : (
              <button
                onClick={handleAdd}
                className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700"
              >
                Add Product
              </button>
            )}
          </div>
        </div>

        {/* PRODUCT LIST */}
        <h2 className="text-xl sm:text-2xl font-medium mb-4 text-gray-700">
          Product Inventory
        </h2>

        {/* MOBILE CARD VIEW */}
        <div className="sm:hidden space-y-4">
          {products.map((prod, index) => (
            <div
              key={prod.id}
              className="bg-white rounded-lg p-4 shadow border"
            >
              <p className="font-bold text-gray-700 mb-2">
                Product #{index + 1}
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="h-16 w-16 object-cover rounded-md border"
                />
                <div>
                  <p className="font-semibold text-gray-800">{prod.name}</p>
                  <p className="text-gray-600">₹{prod.price}</p>
                </div>
              </div>

              {prod.description && (
                <p className="text-gray-500 text-sm mt-2">{prod.description}</p>
              )}

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleEdit(prod)}
                  className="flex-1 py-2 text-center bg-blue-500 text-white rounded-md text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(prod.id)}
                  className="flex-1 py-2 text-center bg-red-500 text-white rounded-md text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden sm:block overflow-x-auto rounded-lg border shadow bg-white mt-4">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-gray-600">
                  Product No.
                </th>
                <th className="px-6 py-4 text-left font-semibold text-gray-600">
                  Image
                </th>
                <th className="px-6 py-4 text-left font-semibold text-gray-600">
                  Name
                </th>
                <th className="px-6 py-4 text-left font-semibold text-gray-600">
                  Price
                </th>
                <th className="px-6 py-4 text-left font-semibold text-gray-600">
                  Description
                </th>
                <th className="px-6 py-4 text-center font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {products.map((prod, index) => (
                <tr key={prod.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4">
                    <img
                      src={prod.image}
                      className="h-12 w-12 object-cover rounded-md border"
                    />
                  </td>
                  <td className="px-6 py-4">{prod.name}</td>
                  <td className="px-6 py-4">₹{prod.price}</td>
                  <td className="px-6 py-4 max-w-[200px] truncate text-gray-500">
                    {prod.description}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleEdit(prod)}
                      className="text-blue-600 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(prod.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
