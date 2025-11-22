import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";

export default function ViewAllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  const adminEmail = "admin@gmail.com";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  };
    const toggleBlock = async (user) => {
    if (user.email === adminEmail) return;

    const updatedUser = {
      ...user,
      status: user.status === "active" ? "blocked" : "active",
    };

    setUsers((prev) => prev.map((u) => (u.id === user.id ? updatedUser : u)));

    try {
      await fetch(`http://localhost:3000/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      }); 
    } catch (err) {
      console.error("Failed to update user:", err);
      fetchUsers();
    }
  };

  const sortedUsers = [...users].sort((a, b) =>
    a.email === adminEmail ? -1 : b.email === adminEmail ? 1 : 0
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row">
      {/* MOBILE MENU BUTTON */}
      <button
        className="lg:hidden bg-gray-900 text-white px-4 py-3 shadow-md"
        onClick={() => setMobileMenu(true)}
      >
        ☰ Menu  
      </button>

      {/* SIDEBAR */}
      <div
        className={`
          fixed lg:static top-0 left-0 h-full z-50
          transform lg:transform-none transition-transform duration-300
          ${mobileMenu ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <Sidebar />
        <button
          className="lg:hidden absolute top-3 right-3 text-white text-xl"
          onClick={() => setMobileMenu(false)}
        >
          ✕
        </button>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 border-b pb-3">
          Active Users
        </h2>

        {loading ? (
          <p className="text-center text-gray-500 mt-6">Loading users...</p>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden sm:block overflow-x-auto shadow-md border rounded-lg">
              <table className="min-w-full bg-white divide-y divide-gray-200">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {sortedUsers.map((user, index) => (
                    <tr
                      key={user.id}
                      className={`${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-gray-100 transition`}
                    >
                      <td className="py-3 px-6 font-semibold text-gray-900">
                        {user.id}
                      </td>
                      <td className="py-3 px-6 text-gray-700">{user.email}</td>
                      <td className="py-3 px-6 capitalize text-gray-700">
                        {user.role}
                      </td>
                      <td className="py-3 px-6">
                        <span
                          className={`px-3 py-1 text-sm font-semibold rounded-full ${
                            user.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-6">
                        {user.email === adminEmail ? (
                          <span className="text-gray-400 font-medium">
                            Admin
                          </span>
                        ) : (
                          <button
                            onClick={() => toggleBlock(user)}
                            className={`px-4 py-2 rounded-lg text-white font-semibold shadow-sm transition ${
                              user.status === "active"
                                ? "bg-red-500 hover:bg-red-600"
                                : "bg-green-500 hover:bg-green-600"
                            }`}
                          >
                            {user.status === "active" ? "Block" : "Unblock"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARDS */}
            <div className="sm:hidden space-y-4">
              {sortedUsers.map((user) => (
                <div
                  key={user.id}
                  className="bg-white shadow rounded-lg p-4 border"
                >
                  <p className="font-bold text-gray-800 text-lg">
                    User #{user.id}
                  </p>

                  <p className="mt-2 text-gray-700 text-sm">
                    <span className="font-semibold">Email:</span> {user.email}
                  </p>

                  <p className="text-gray-700 text-sm capitalize">
                    <span className="font-semibold">Role:</span> {user.role}
                  </p>

                  <p className="mt-2">
                    <span
                      className={`px-3 py-1 text-sm font-semibold rounded-full ${
                        user.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </p>

                  <div className="mt-4">
                    {user.email === adminEmail ? (
                      <p className="text-gray-400 font-medium">Admin</p>
                    ) : (
                      <button
                        onClick={() => toggleBlock(user)}
                        className={`w-full py-2 rounded-md text-white font-semibold shadow-md ${
                          user.status === "active"
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-green-500 hover:bg-green-600"
                        }`}
                      >
                        {user.status === "active" ? "Block" : "Unblock"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {users.length === 0 && (
              <p className="text-center text-gray-500 mt-6">No users found.</p>
            )}
          </>
        )}
      </main>
    </div>
  );
}
