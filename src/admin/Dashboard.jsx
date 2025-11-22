import React from "react";
import Sidebar from "./Sidebar";
import OrderStatistics from "./OrderStatistics";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Dashboard Overview
        </h1>
        <div className="rounded-xl bg-white shadow p-6">
          <OrderStatistics />
        </div>
      </main>
    </div>
  );
}
