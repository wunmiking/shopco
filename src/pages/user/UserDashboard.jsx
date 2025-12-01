// src/pages/account/UserDashboard.jsx
import React from "react";
import AdminCard from "@/components/admin/AdminCard";
import { RiShoppingBag3Line, RiFileList3Line, RiUser3Line } from "@remixicon/react";

export default function UserDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <AdminCard title="Orders" value="12" icon={RiFileList3Line} />
        <AdminCard title="Saved Items" value="4" icon={RiShoppingBag3Line} />
        <AdminCard title="Account Level" value="Basic" icon={RiUser3Line} />
      </div>

      <section className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-3">Recent Orders</h2>
        <div className="text-sm text-gray-600">You have no recent orders (demo).</div>
      </section>
    </div>
  );
}
