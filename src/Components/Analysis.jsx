import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Dummy Data
const shipmentsData = [
  { month: "Jan", shipments: 30 },
  { month: "Feb", shipments: 45 },
  { month: "Mar", shipments: 60 },
  { month: "Apr", shipments: 50 },
  { month: "May", shipments: 80 },
];

const paymentsData = [
  { month: "Jan", payments: 4000 },
  { month: "Feb", payments: 3200 },
  { month: "Mar", payments: 5000 },
  { month: "Apr", payments: 4500 },
  { month: "May", payments: 6000 },
];

const invoicesData = [
  { name: "Paid", value: 65 },
  { name: "Pending", value: 25 },
  { name: "Overdue", value: 10 },
];

// Brand Colors
const COLORS = ["#5B44B9", "#2C82E1", "#FF4444"];

function Analysis() {
  // Quick stats
  const totalShipments = shipmentsData.reduce((sum, d) => sum + d.shipments, 0);
  const totalPayments = paymentsData.reduce((sum, d) => sum + d.payments, 0);
  const paidInvoices = invoicesData.find((i) => i.name === "Paid").value;

  return (
    <div className="p-6 grid gap-6 bg-gray-50 min-h-screen">
      {/* === Summary Cards === */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Shipments Card */}
        <div className="rounded-2xl shadow-lg bg-white p-6 dark:bg-gray-800 border-t-4 border-[#5B44B9]">
          <h3 className="text-sm font-medium text-gray-500">Total Shipments</h3>
          <p className="text-2xl font-bold text-[#5B44B9]">{totalShipments}</p>
          <p className="text-xs text-gray-400 mt-1">Based on monthly data</p>
        </div>

        {/* Payments Card */}
        <div className="rounded-2xl shadow-lg bg-white p-6 dark:bg-gray-800 border-t-4 border-[#2C82E1]">
          <h3 className="text-sm font-medium text-gray-500">Total Payments</h3>
          <p className="text-2xl font-bold text-[#2C82E1]">
            ${totalPayments.toLocaleString()}
          </p>
          <p className="text-xs text-gray-400 mt-1">Sum of all months</p>
        </div>

        {/* Invoices Card */}
        <div className="rounded-2xl shadow-lg bg-white p-6 dark:bg-gray-800 border-t-4 border-green-500">
          <h3 className="text-sm font-medium text-gray-500">Paid Invoices</h3>
          <p className="text-2xl font-bold text-green-500">{paidInvoices}%</p>
          <p className="text-xs text-gray-400 mt-1">Of total invoices</p>
        </div>
      </div>

      {/* === Charts === */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Line Chart - Shipments */}
        <div className="rounded-2xl shadow-lg bg-white p-4 dark:bg-gray-800">
          <h2 className="text-lg font-semibold mb-2 text-[#5B44B9]">
            📦 Shipments Trend
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={shipmentsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="shipments"
                stroke="#5B44B9"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Invoices */}
        <div className="rounded-2xl shadow-lg bg-white p-4 dark:bg-gray-800">
          <h2 className="text-lg font-semibold mb-2 text-[#2C82E1]">
            📑 Invoices Status
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={invoicesData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {invoicesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart - Payments */}
      <div className="rounded-2xl shadow-lg bg-white p-4 dark:bg-gray-800">
        <h2 className="text-lg font-semibold mb-2 text-[#2C82E1]">
          💳 Payments Overview
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={paymentsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="payments" fill="#2C82E1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analysis;
