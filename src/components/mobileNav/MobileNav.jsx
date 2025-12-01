// src/components/MobileNav/MobileNav.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import { navbarLinks } from "@/config/navigation";
import { useAuth } from "@/store/AuthProvider";
import { Menu, X, LogOut } from "lucide-react";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (href) =>
    location.pathname === href || location.pathname.startsWith(href + "/");

  const toggleMenu = () => setOpen((prev) => !prev);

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
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b shadow-sm">
        <button onClick={toggleMenu}>
          <Menu size={26} />
        </button>

        <h1 className="text-lg font-semibold">ShopCo</h1>

        <div className="w-6"></div>
      </div>

      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={toggleMenu}
        ></div>
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 p-5 transform transition-transform duration-300 
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Menu</h2>
          <button onClick={toggleMenu}>
            <X size={26} />
          </button>
        </div>

        {/* User Info */}
        {user && (
          <div className="mb-6">
            <p className="font-semibold text-lg">{user.name || "User"}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        )}

        {/* PUBLIC LINKS */}
        <div className="mb-8">
          <h3 className="text-xs uppercase font-semibold text-gray-500 mb-3">
            Main Menu
          </h3>
          <nav className="space-y-2">
            {navbarLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={toggleMenu}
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
            <h3 className="text-xs uppercase font-semibold text-gray-500 mb-3">
              Dashboard
            </h3>
            <nav className="space-y-2">
              {dashboardLinks.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={toggleMenu}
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

        {/* LOGOUT */}
        {user && (
          <button
            onClick={() => {
              toggleMenu();
              logout();
            }}
            className="flex items-center gap-2 w-full p-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-100"
          >
            <LogOut size={18} />
            Logout
          </button>
        )}
      </aside>
    </>
  );
}
