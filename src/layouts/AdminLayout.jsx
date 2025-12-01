import React from "react";
import { NavLink, Outlet } from "react-router";
import { useAuth } from "@/store";
import {
  RiLogoutBoxLine,
  RiDashboardLine,
  RiShoppingBag3Line,
  RiUser3Line,
  RiSettings3Line,
  RiFileList3Line
} from "@remixicon/react";

export default function AdminLayout() {
  const { user, logout } = useAuth();

  const navItems = [
    {
      id: "overview",
      name: "Dashboard",
      href: "/admin",
      Icon: RiDashboardLine,
    },
    {
      id: "products",
      name: "Products",
      href: "/admin/products",
      Icon: RiShoppingBag3Line,
    },
    {
      id: "orders",
      name: "Orders",
      href: "/admin/orders",
      Icon: RiFileList3Line,
    },
    {
      id: "users",
      name: "Users",
      href: "/admin/users",
      Icon: RiUser3Line,
    },
    {
      id: "settings",
      name: "Settings",
      href: "/admin/settings",
      Icon: RiSettings3Line,
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-64 bg-white shadow-lg">
        <div className="px-6 py-8 border-b">
          <h1 className="text-2xl font-bold tracking-tight">ShopCo Admin</h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition 
                ${isActive ? "bg-black text-white" : "text-gray-700 hover:bg-gray-200"}`
              }
            >
              <item.Icon size={20} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={logout}
          className="mx-4 mb-6 flex items-center gap-3 px-4 py-3 
            text-red-600 font-semibold rounded-lg hover:bg-red-100 transition"
        >
          <RiLogoutBoxLine size={20} />
          Logout
        </button>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        {/* TOP NAV */}
        <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
          <h2 className="text-xl font-semibold">Admin Dashboard</h2>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold">{user?.name || "Admin"}</p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role || "admin"}
              </p>
            </div>

            <img
              src={user?.avatar || "/default-avatar.png"}
              alt="Avatar"
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
