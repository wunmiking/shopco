// src/admin/components/AdminSidebar.jsx
import React from "react";
import { NavLink } from "react-router";
import { adminSidebar } from "@/config/sidebarConfig";

export default function AdminSidebar() {
  return (
    <div className="w-64 bg-white border-r min-h-screen p-4 hidden md:block">
      <div className="mb-6 font-bold text-lg">ShopCo Admin</div>
      <nav className="space-y-2">
        {adminSidebar.map((item) => (
          <NavLink
            key={item.id}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded ${isActive ? "bg-base-200 font-semibold" : "hover:bg-base-100"}`
            }
          >
            <item.Icon />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
