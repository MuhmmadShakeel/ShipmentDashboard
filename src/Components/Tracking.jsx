import React, { useState } from "react";
import { Search } from "lucide-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Tracking() {
  // Dummy data (replace later with API data)
  const trackingData = [
    {
      id: "Ship001",
      from: "London",
      to: "Paris",
      status: "In Transit",
      eta: "5 hrs",
      map: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg",
    },
    {
      id: "Ship002",
      from: "Berlin",
      to: "Rome",
      status: "Delivered",
      eta: "Reached",
      map: "https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg",
    },
    {
      id: "Ship003",
      from: "New York",
      to: "Los Angeles",
      status: "Not Sent",
      eta: "-",
      map: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg",
    },
    {
      id: "Ship004",
      from: "Dubai",
      to: "Istanbul",
      status: "In Transit",
      eta: "12 hrs",
      map: "https://images.pexels.com/photos/386009/pexels-photo-386009.jpeg",
    },
  ];

  // Line chart data
  const chartData = [
    { day: "Mon", delivered: 2, inTransit: 1 },
    { day: "Tue", delivered: 3, inTransit: 2 },
    { day: "Wed", delivered: 4, inTransit: 2 },
    { day: "Thu", delivered: 5, inTransit: 3 },
    { day: "Fri", delivered: 6, inTransit: 1 },
  ];

  // State for search
  const [search, setSearch] = useState("");

  // Filtered Data
  const filteredData = trackingData.filter(
    (item) =>
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.from.toLowerCase().includes(search.toLowerCase()) ||
      item.to.toLowerCase().includes(search.toLowerCase())
  );

  // Status colors
  const getStatusColor = (status) => {
    switch (status) {
      case "In Transit":
        return "text-yellow-600 font-semibold";
      case "Delivered":
        return "text-green-600 font-semibold";
      case "Not Sent":
        return "text-red-600 font-semibold";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
      {/* Page Heading */}
      <h1 className="text-4xl font-extrabold text-center text-[#1A77D2] mb-8 tracking-wide drop-shadow-lg">
        Shipment Tracking Dashboard
      </h1>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl shadow text-center">
          <h2 className="text-sm font-medium text-gray-600">Total Shipments</h2>
          <p className="text-2xl font-bold text-[#1A77D2]">
            {trackingData.length}
          </p>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl shadow text-center">
          <h2 className="text-sm font-medium text-gray-600">Delivered</h2>
          <p className="text-2xl font-bold text-green-600">
            {trackingData.filter((i) => i.status === "Delivered").length}
          </p>
        </div>
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-xl shadow text-center">
          <h2 className="text-sm font-medium text-gray-600">In Transit</h2>
          <p className="text-2xl font-bold text-yellow-600">
            {trackingData.filter((i) => i.status === "In Transit").length}
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center bg-white shadow rounded-xl w-full md:w-1/2 px-3">
          <Search className="text-gray-500 w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Search by Invoice ID or Route..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-2 outline-none rounded-xl"
          />
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Shipments Tracking Details
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-left">
                <th className="p-3">Map</th>
                <th className="p-3">Shipment ID</th>
                <th className="p-3">From</th>
                <th className="p-3">To</th>
                <th className="p-3">Status</th>
                <th className="p-3">ETA</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3">
                    <img
                      src={item.map}
                      alt="map"
                      className="w-20 h-12 object-cover rounded-lg shadow"
                    />
                  </td>
                  <td className="p-3 font-medium">{item.id}</td>
                  <td className="p-3">{item.from}</td>
                  <td className="p-3">{item.to}</td>
                  <td className={`p-3 ${getStatusColor(item.status)}`}>
                    {item.status}
                  </td>
                  <td className="p-3">{item.eta}</td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-gray-500">
                    No results found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="grid gap-6 md:hidden">
        {filteredData.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <img
              src={item.map}
              alt="map"
              className="w-full h-32 object-cover rounded-lg mb-3"
            />
            <h3 className="text-lg font-bold text-gray-800">{item.id}</h3>
            <p className="text-sm text-gray-600">
              {item.from} ➝ {item.to}
            </p>
            <p className={`mt-2 ${getStatusColor(item.status)}`}>
              {item.status} | ETA: {item.eta}
            </p>
          </div>
        ))}
        {filteredData.length === 0 && (
          <p className="text-center text-gray-500">No results found.</p>
        )}
      </div>

      {/* Line Chart */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Shipment Trends (Weekly)
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid stroke="#e5e7eb" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="delivered" stroke="#1E88E5" strokeWidth={3} />
            <Line type="monotone" dataKey="inTransit" stroke="#FFB300" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Tracking;
