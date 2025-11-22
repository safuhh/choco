import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";

export default function OrderStatistics() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    delivered: 0,
    pending: 0,
    cancelled: 0,
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:3000/delivery");
      const data = await res.json();

      setOrders(data);
      calculateStats(data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
    setLoading(false);
  };

  const calculateStats = (orders) => {
    const totalOrders = orders.length;

    const delivered = orders.filter((o) => o.status === "delivered").length;
    const pending = orders.filter((o) => o.status === "pending").length;
    const cancelled = orders.filter((o) => o.status === "cancelled").length;

    const totalRevenue = orders.reduce((sum, o) => {
      if (o.products?.length) {
        const productTotal = o.products.reduce(
          (acc, p) => acc + (p.price || 0) * (p.quantity || 1),
          0
        );
        return sum + productTotal;
      }
      return sum;
    }, 0);

    setStats({
      totalOrders,
      totalRevenue,
      delivered,
      pending,
      cancelled,
    });
  };

  if (loading)
    return (
      <div className="p-4 sm:p-6 text-gray-700 font-medium text-base sm:text-lg">
        Loading analytics...
      </div>
    );

  // Donut chart
  const donutOptions = {
    chart: {
      type: "donut",
      toolbar: { show: false },
    },
    labels: ["Delivered", "Pending", "Cancelled"],
    colors: ["#16a34a", "#eab308", "#dc2626"],
    legend: {
      position: "bottom",
    },
    responsive: [
      {
        breakpoint: 640,
        options: {
          chart: { width: "100%" },
          legend: { position: "bottom" },
        },
      },
    ],
  };

  const donutSeries = [stats.delivered, stats.pending, stats.cancelled];

  // Scatter chart
  const scatterOptions = {
    chart: {
      type: "scatter",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    xaxis: {
      categories: ["Jun", "July", "Aug", "Sep", "Oct", "Nov"],
    },
    responsive: [
      {
        breakpoint: 640,
        options: {
          chart: { width: "100%" },
        },
      },
    ],
  };

  const scatterSeries = [
    {
      name: "Revenue",
      data: [
        { x: "Jun", y: 2000 },
        { x: "July", y: 1000 },
        { x: "Aug", y: 5000 },
        { x: "Sep", y: 3000 },
        { x: "Oct", y: 3500 },
        { x: "Nov", y: stats.totalRevenue },
      ],
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white min-h-screen text-gray-800">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 sm:mb-8">
        Order Analytics
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 mb-8 sm:mb-10">
        {[
          {
            title: "Total Orders",
            value: stats.totalOrders,
            color: "border-blue-500 text-blue-600",
            dot: "bg-blue-500",
          },
          {
            title: "Total Revenue",
            value: `₹${stats.totalRevenue.toLocaleString("en-IN")}`,
            color: "border-green-500 text-green-600",
            dot: "bg-green-500",
          },
          {
            title: "Delivered",
            value: stats.delivered,
            color: "border-purple-500 text-purple-600",
            dot: "bg-purple-500",
          },
          {
            title: "Pending",
            value: stats.pending,
            color: "border-yellow-500 text-yellow-600",
            dot: "bg-yellow-500",
          },
          {
            title: "Cancelled",
            value: stats.cancelled,
            color: "border-red-500 text-red-600",
            dot: "bg-red-500",
          },
        ].map((c, i) => (
          <div
            key={i}
            className={`relative p-4 sm:p-5 rounded-xl bg-white border shadow-md border-t-4 ${c.color}`}
          >
            <div
              className={`h-2 w-2 rounded-full ${c.dot} absolute top-4 right-4`}
            />
            <p className="text-xs sm:text-sm text-gray-500">{c.title}</p>
            <p className="mt-2 text-2xl sm:text-3xl font-bold break-words">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Donut Chart */}
        <div className="bg-gray-50 rounded-xl p-4 sm:p-5 border shadow-sm flex flex-col">
          <h3 className="text-base sm:text-lg font-semibold mb-4">
            Order Distribution
          </h3>
          <div className="flex-1 w-full">
            <ReactApexChart
              options={donutOptions}
              series={donutSeries}
              type="donut"
              height={280}
              width="100%"
            />
          </div>
        </div>

        {/* Scatter Chart */}
        <div className="bg-gray-50 rounded-xl p-4 sm:p-5 border shadow-sm flex flex-col">
          <h3 className="text-base sm:text-lg font-semibold mb-4">
            Monthly Earnings
          </h3>
          <div className="flex-1 w-full">
            <ReactApexChart
              options={scatterOptions}
              series={scatterSeries}
              type="scatter"
              height={280}
              width="100%"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
