import React, { useState } from "react";
import {
  Home,
  Package,
  FileText,
  CreditCard,
  Map,
  Users,
  BarChart,
  Menu,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Analysis", path: "/analysis", icon: <Home size={20} className="text-yellow-300" /> },
    { name: "Shipments", path: "/shipments", icon: <Package size={20} className="text-green-300" /> },
    { name: "Invoices", path: "/invoices", icon: <FileText size={20} className="text-pink-300" /> },
    { name: "Payments", path: "/payments", icon: <CreditCard size={20} className="text-orange-300" /> },
    { name: "Tracking Updates", path: "/tracking", icon: <Map size={20} className="text-blue-300" /> },
    { name: "Users", path: "/users", icon: <Users size={20} className="text-red-300" /> },
    { name: "Reports", path: "/reports", icon: <BarChart size={20} className="text-purple-300" /> },
  ];

  return (
    <>
      {/* Toggle Button (mobile only) */}
    <div className="lg:hidden fixed top-15 left-0 z-50 w-screen px-2">
  <button
    onClick={() => setIsOpen(!isOpen)}
    className="p-2 bg-[#1E88E5] text-white shadow-md w-full"
  >
    {isOpen ? <X size={22} /> : <Menu size={22} />}
  </button>
</div>
      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-screen w-64 
        bg-gradient-to-b from-[#1E88E5] to-[#5E35B1] text-white flex flex-col shadow-xl 
        transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-5 text-xl font-bold tracking-wide border-b border-white/20">
          Dashboard
        </div>

        {/* Menu */}
        <nav className="flex-1 mt-4">
          {menuItems.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors 
                ${isActive ? "bg-white/20" : "hover:bg-white/10"}`
              }
              onClick={() => setIsOpen(false)}
            >
              {item.icon} {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 text-xs text-center border-t border-white/20 opacity-80">
          © 2025 Logistics System
        </div>
      </div>
    </>
  );
}

export default Sidebar;
