// src/components/Sidebar/Sidebar.jsx
import React from "react";
import { Link, useLocation } from "react-router";
import { navbarLinks } from "@/config/navigation";
import { useAuth } from "@/store/AuthProvider";
import { LogOut } from "lucide-react";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (href) =>
    location.pathname === href || location.pathname.startsWith(href + "/");

  // Add dashboard links if user is logged in
  const userDashboardLinks = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Orders", href: "/dashboard/orders" },
    { label: "Profile", href: "/dashboard/profile" },
    { label: "Settings", href: "/dashboard/settings" },
  ];

  const adminDashboardLinks = [
    { label: "Admin Panel", href: "/admin" },
    { label: "Products", href: "/admin/products" },
    { label: "Create Product", href: "/admin/products/create" },
    { label: "Users", href: "/admin/users" },
    { label: "Analytics", href: "/admin/analytics" },
  ];

  const dashboardLinks =
    user?.role === "admin" ? adminDashboardLinks : userDashboardLinks;

  return (
    <aside className="hidden lg:block fixed left-0 top-0 h-full w-[220px] bg-white border-r p-5 shadow-sm z-40">
      {/* User Info */}
      {user && (
        <div className="mb-8">
          <h2 className="text-lg font-bold">Hello, {user.name || "User"}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      )}

      {/* PUBLIC LINKS from navigation config */}
      <div className="mb-10">
        <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">
          Main Menu
        </h3>
        <nav className="space-y-2">
          {navbarLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`block p-2 rounded-lg text-sm transition 
                ${
                  isActive(item.href)
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* DASHBOARD LINKS */}
      {user && (
        <div className="mb-10">
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">
            Dashboard
          </h3>
          <nav className="space-y-2">
            {dashboardLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`block p-2 rounded-lg text-sm transition 
                  ${
                    isActive(item.href)
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Logout */}
      {user && (
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full p-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-100"
        >
          <LogOut size={18} />
          Logout
        </button>
      )}
    </aside>
  );
}
