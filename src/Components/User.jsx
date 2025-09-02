import React, { useState } from "react";
import { Search, Bell } from "lucide-react";

function User() {
  // Dummy user data
  const [users, setUsers] = useState([
    { id: 1, name: "Ali Khan", email: "ali@example.com", role: "User", status: "Verified" },
    { id: 2, name: "Sara Malik", email: "sara@example.com", role: "Admin", status: "Unverified" },
    { id: 3, name: "Ahmed Raza", email: "ahmed@example.com", role: "User", status: "Verified" },
    { id: 4, name: "Fatima Noor", email: "fatima@example.com", role: "User", status: "Unverified" },
  ]);

  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState("");

  // Handle role change
  const handleRoleChange = (id, newRole) => {
    setUsers(users.map(user => (user.id === id ? { ...user, role: newRole } : user)));
    setNotification(`Role updated to ${newRole}`);
    setTimeout(() => setNotification(""), 3000); // hide after 3s
  };

  // Filter users by search
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Notification */}
      {notification && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded-lg shadow text-sm md:text-base">
          {notification}
        </div>
      )}

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-6">
        <div className="bg-white shadow-lg rounded-xl p-4 md:p-6 text-center">
          <h3 className="text-gray-500 text-sm md:text-base">Total Users</h3>
          <p className="text-2xl md:text-3xl font-bold text-[#1E88E5]">{users.length}</p>
        </div>
        <div className="bg-white shadow-lg rounded-xl p-4 md:p-6 text-center">
          <h3 className="text-gray-500 text-sm md:text-base">Verified Users</h3>
          <p className="text-2xl md:text-3xl font-bold text-[#5E35B1]">
            {users.filter(u => u.status === "Verified").length}
          </p>
        </div>
        <div className="bg-white shadow-lg rounded-xl p-4 md:p-6 text-center">
          <h3 className="text-gray-500 text-sm md:text-base">Admins</h3>
          <p className="text-2xl md:text-3xl font-bold text-[#1E88E5]">
            {users.filter(u => u.role === "Admin").length}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-3">
        <div className="flex items-center bg-white shadow rounded-lg px-3 py-2 w-full md:w-1/3">
          <Search className="w-5 h-5 text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search users..."
            className="outline-none w-full text-sm md:text-base"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Bell className="w-6 h-6 text-gray-600 cursor-pointer mt-2 md:mt-0" />
      </div>

      {/* User Table for md+ screens */}
      <div className="hidden md:block bg-white shadow-lg rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-sm">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id} className="border-t hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3 font-medium">
                  {/* Avatar */}
                  <div className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 bg-gray-100 text-lg font-bold text-gray-600">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  {user.name}
                </td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.role === "Admin"
                        ? "bg-[#1E88E5] text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.status === "Verified"
                        ? "bg-green-100 text-green-700 border border-[#5C44B9]"
                        : "bg-gradient-to-r from-[#2D83E1] to-[#5C44B9] text-white"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="p-4">
                  <select
                    className="border rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-[#1E88E5]"
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                  >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {filteredUsers.map(user => (
          <div
            key={user.id}
            className="bg-white shadow-md rounded-xl p-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 bg-gray-100 text-lg font-bold text-gray-600">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="font-semibold">{user.name}</h4>
                <p className="text-gray-500 text-sm">{user.email}</p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  user.role === "Admin"
                    ? "bg-[#1E88E5] text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {user.role}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  user.status === "Verified"
                    ? "bg-green-100 text-green-700 border border-[#5C44B9]"
                    : "bg-gradient-to-r from-[#2D83E1] to-[#5C44B9] text-white"
                }`}
              >
                {user.status}
              </span>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Change Role:</label>
              <select
                className="w-full border rounded-md px-2 py-1 text-sm mt-1 focus:ring-2 focus:ring-[#1E88E5]"
                value={user.role}
                onChange={(e) => handleRoleChange(user.id, e.target.value)}
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default User;
