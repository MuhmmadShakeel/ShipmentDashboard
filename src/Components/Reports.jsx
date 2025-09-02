import React from "react";
import { Users, CheckCircle, XCircle, BarChart3, Activity } from "lucide-react";

function Reports() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#eef2f7] p-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-[#2D83E1] drop-shadow-sm">
          Project Reports
        </h1>
        <p className="text-gray-600 mt-2">
          A quick overview of our project’s performance and progress.
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Total Users */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition">
          <Users className="w-10 h-10 text-[#2D83E1] mb-4" />
          <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
          <p className="text-3xl font-bold text-[#2D83E1] mt-2">1,245</p>
        </div>

        {/* Verified Reports */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition">
          <CheckCircle className="w-10 h-10 text-green-500 mb-4" />
          <h3 className="text-lg font-semibold text-gray-700">Verified Reports</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">1,120</p>
        </div>

        {/* Unverified Reports */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition">
          <XCircle className="w-10 h-10 text-red-500 mb-4" />
          <h3 className="text-lg font-semibold text-gray-700">Unverified Reports</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">125</p>
        </div>
      </div>

      {/* Bottom Report Section */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Project Progress */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-7 h-7 text-[#5C44B9]" />
            <h3 className="text-xl font-bold text-gray-800">Project Progress</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Current progress of our project milestones and overall completion rate.
          </p>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-[#2D83E1] to-[#5C44B9] h-4 rounded-full"
              style={{ width: "78%" }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-2">78% Completed</p>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-7 h-7 text-[#2D83E1]" />
            <h3 className="text-xl font-bold text-gray-800">Key Statistics</h3>
          </div>
          <ul className="space-y-3 text-gray-700">
            <li>✅ 5 New Admins Added This Month</li>
            <li>📌 320 Active Daily Users</li>
            <li>⚡ Server Uptime: 99.8%</li>
            <li>🚀 12 Features Released</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Reports;
