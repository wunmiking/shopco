// src/admin/pages/AdminDashboard.jsx
import React from "react";
import AdminSidebar from "@/admin/components/AdminSidebar";
import { Link } from "react-router";
import { shopcoStats } from "@/utils/constants";

export default function AdminDashboard() {
  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {shopcoStats.map(s => (
            <div key={s.id} className="bg-white p-4 rounded shadow">
              <div className="text-2xl font-extrabold">{s.title}</div>
              <div className="text-sm text-gray-500">{s.subtitle}</div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="font-semibold mb-2">Quick Actions</h2>
          <div className="flex gap-3">
            <Link to="/admin/products/new" className="btn btn-primary">Add Product</Link>
            <Link to="/admin/products" className="btn">Manage Products</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
