import React from "react";
import { Search, Settings, LogOut, User } from "lucide-react";

function Navbar() {
  return (
    <nav className="sticky  top-0 left-0 md:left-64 right-0 bg-[#1E1E2F] text-white flex items-center justify-between px-4 md:px-6 py-3 shadow-lg z-50  ">
      {/* Left: Search */}
      <div className="flex-1 flex items-center">
        <div className="relative w-full max-w-sm md:max-w-md">
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#2A2A3D] text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search
            size={18}
            className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      {/* Right: Profile + Settings + Logout */}
      <div className="flex items-center gap-3 md:gap-5 ml-3">
        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
          <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">
            <User size={18} />
          </div>
          <span className="hidden sm:inline text-sm">Shaki</span>
        </div>

        {/* Settings */}
        <button className="flex items-center gap-2 px-2 md:px-3 py-2 hover:bg-white/10 rounded-lg transition-colors">
          <Settings size={18} />
          <span className="hidden md:inline text-sm">Settings</span>
        </button>

        {/* Logout */}
        <button className="flex items-center gap-2 px-2 md:px-3 py-2 hover:bg-red-500/20 rounded-lg transition-colors">
          <LogOut size={18} />
          <span className="hidden md:inline text-sm">Logout</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
