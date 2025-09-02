import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Dummy data for chart
const data = [
  { month: "Jan", shipments: 30 },
  { month: "Feb", shipments: 45 },
  { month: "Mar", shipments: 60 },
  { month: "Apr", shipments: 50 },
  { month: "May", shipments: 75 },
  { month: "Jun", shipments: 90 },
];

// Dummy shipment cards (15 total)
const shipmentCards = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  customerId: `CUST-${1000 + i + 1}`,
  service: ["Express", "Standard", "Economy"][i % 3],
  receiver: ["John Doe", "Alice Smith", "Michael Lee", "Emma Johnson"][i % 4],
  address: `${Math.floor(Math.random() * 999)} Example St`,
  city: ["New York", "Chicago", "Los Angeles", "San Francisco"][i % 4],
  country: "USA",
  postalCode: `${10000 + i}`,
  status: "Status", // ✅ Default option
}));

// ✅ Custom tooltip for chart
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="p-3 rounded-lg text-white text-sm font-semibold shadow-lg"
        style={{
          background: "linear-gradient(135deg, #1E88E5, #5E35B1)",
        }}
      >
        {label}: {payload[0].value} 📦
      </div>
    );
  }
  return null;
};

function Shipment() {
  const [search, setSearch] = useState("");
  const [shipments, setShipments] = useState(shipmentCards);

  const totalShipments = shipments.length;
  const fulfilledShipments = shipments.filter((s) => s.status === "Fulfilled").length;
  const pendingShipments = shipments.filter((s) => s.status === "Pending").length;

  // ✅ Filter shipments globally
  const filteredShipments = shipments.filter((card) =>
    Object.values(card).some((val) =>
      val.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  // ✅ Handle status change
  const handleStatusChange = (id, newStatus) => {
    setShipments((prev) =>
      prev.map((shipment) =>
        shipment.id === id ? { ...shipment, status: newStatus } : shipment
      )
    );
  };

  return (
    <div className="relative min-h-screen p-6 bg-white">
      {/* Decorative Background Divs */}
      <div className="absolute top-8 left-16 w-32 h-72 bg-[#1A77D2] rounded-2xl blur-2xl -z-10"></div>
      <div className="absolute bottom-16 right-24 w-36 h-80 bg-[#2A2A3D] rounded-2xl blur-2xl -z-10"></div>
      <div className="absolute top-1/2 left-1/3 w-28 h-64 bg-[#4527A0] rounded-2xl blur-2xl -z-10"></div>

      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-center text-[#1A77D2] mb-6 tracking-wide drop-shadow-lg">
        Shipment Management Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white shadow-lg p-8 rounded-2xl border-t-4 border-[#1A77D2] text-center">
          <h2 className="text-lg font-semibold text-gray-600">Total Shipments</h2>
          <p className="text-4xl font-bold text-[#1A77D2]">{totalShipments}</p>
        </div>
        <div className="bg-white shadow-lg p-8 rounded-2xl border-t-4 border-green-500 text-center">
          <h2 className="text-lg font-semibold text-gray-600">Fulfilled</h2>
          <p className="text-4xl font-bold text-green-500">{fulfilledShipments}</p>
        </div>
        <div className="bg-white shadow-lg p-8 rounded-2xl border-t-4 border-blue-500 text-center">
          <h2 className="text-lg font-semibold text-gray-600">Pending</h2>
          <p className="text-4xl font-bold text-blue-500">{pendingShipments}</p>
        </div>
      </div>

      {/* 🔍 Search Bar */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search shipments by any field..."
          className="w-full md:w-1/2 p-3 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-[#1A77D2]"
        />
      </div>

      {/* Shipment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
        {filteredShipments.map((card) => (
          <div
            key={card.id}
            className="relative bg-white border border-gray-300 rounded-2xl shadow-lg py-10 p-8 h-[320px] flex flex-col justify-between hover:shadow-xl transition-all duration-500"
          >
            {/* ✅ Status Dropdown */}
            <div className="absolute top-2 left-3">
              <select
                value={card.status}
                onChange={(e) => handleStatusChange(card.id, e.target.value)}
                className={`text-xs font-bold px-3 py-1 rounded-full shadow-md cursor-pointer focus:outline-none
                  ${
                    card.status === "Status"
                      ? "bg-gray-400 text-white"
                      : card.status === "Pending"
                      ? "bg-gradient-to-r from-blue-600 to-purple-700 text-white"
                      : "bg-green-500 text-white"
                  }`}
              >
                <option value="Status">Status</option>
                <option value="Pending">Pending</option>
                <option value="Fulfilled">Fulfilled</option>
              </select>
            </div>

            <h2 className="text-2xl font-bold text-[#1A77D2] mb-4">
              Shipment #{card.id}
            </h2>
            <div className="space-y-2 text-md">
              <p className="text-gray-600">
                <span className="font-semibold text-[#1A77D2]">Customer ID:</span>{" "}
                {card.customerId}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold text-[#1A77D2]">Service:</span>{" "}
                {card.service}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold text-[#1A77D2]">Receiver:</span>{" "}
                {card.receiver}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold text-[#1A77D2]">Address:</span>{" "}
                {card.address}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold text-[#1A77D2]">City:</span>{" "}
                {card.city}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold text-[#1A77D2]">Country:</span>{" "}
                {card.country}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold text-[#1A77D2]">Postal Code:</span>{" "}
                {card.postalCode}
              </p>
            </div>
          </div>
        ))}

        {/* If no results */}
        {filteredShipments.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">
            No shipments found 🚫
          </p>
        )}
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-300">
        <h2 className="text-3xl font-bold text-[#1A77D2] mb-8 text-center">
          Monthly Shipment Overview
        </h2>
        <div className="h-[350px] w-full relative">
          <ResponsiveContainer>
            <BarChart
              data={data}
              margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
              <XAxis
                dataKey="month"
                tick={{ fill: "#1E293B", fontSize: 14, fontWeight: 600 }}
              />
              <YAxis
                tick={{ fill: "#1E293B", fontSize: 14, fontWeight: 600 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                height={36}
                wrapperStyle={{ color: "#1E293B" }}
              />
              <Bar
                dataKey="shipments"
                fill="url(#colorShipments)"
                radius={[10, 10, 0, 0]}
                barSize={80}
              />
              <defs>
                <linearGradient id="colorShipments" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A77D2" stopOpacity={0.95} />
                  <stop offset="95%" stopColor="#4527A0" stopOpacity={0.85} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Shipment;
