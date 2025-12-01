import { Link, useLocation } from "react-router";
import { RiMenuLine, RiCloseLine } from "@remixicon/react";
import { useState } from "react";
import { navItems } from "@/utils/navItems";
import Logout from "@/components/Logout";
import { useAuth } from "@/store/AuthProvider";

export default function DashboardNav() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  
  const isActive = (path) => location.pathname === path;

 // 🔍 Filter navigation items based on user role
  const filteredItems = navItems.filter((item) =>
    item.roles.includes(user?.role || "customer")
  );

  return (
    <>
      {/* Mobile Navbar */}
      <div className="md:hidden bg-black text-white flex justify-between items-center p-4">
        <h1 className="text-lg font-bold tracking-wide">SHOP.CO</h1>
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-auto bg-white md:bg-transparent w-64 md:w-60 
        border-r md:border-none transition-transform transform 
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 
        z-40 flex flex-col justify-between`}
      >
        <div className="p-6 space-y-6">
          <h2 className="hidden md:block text-2xl font-extrabold mb-8 text-gray-800">
            Dashboard
          </h2>

          <nav className="space-y-2">
            {filteredItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg font-semibold transition-colors ${
                  isActive(item.path)
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <item.icon size={20} /> {/* ✅ Icon imported from navItems.js */}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout section */}
        <div className="p-6 border-t border-gray-200">
          <Logout />
        </div>
      </aside>

      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}
