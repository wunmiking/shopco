// src/pages/admin/AdminPanel.jsx
import React from "react";
import AdminCard from "@/components/admin/AdminCard";
import { RiShoppingBag3Line, RiFileList3Line, RiUser3Line, RiMoneyDollarCircleLine } from "@remixicon/react";

export default function AdminPanel() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <AdminCard title="Products" value="1,240" icon={RiShoppingBag3Line} />
        <AdminCard title="Orders" value="412" icon={RiFileList3Line} />
        <AdminCard title="Customers" value="2,510" icon={RiUser3Line} />
        <AdminCard title="Revenue" value="₦4.7M" icon={RiMoneyDollarCircleLine} />
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold">Quick actions</h2>
        <div className="mt-4 flex gap-3">
          <a href="/admin/products" className="btn btn-sm btn-outline">Manage Products</a>
          <a href="/admin/orders" className="btn btn-sm btn-outline">View Orders</a>
          <a href="/admin/users" className="btn btn-sm btn-outline">Manage Users</a>
        </div>
      </div>
    </div>
  );
}
