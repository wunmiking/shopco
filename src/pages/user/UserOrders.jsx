// src/pages/account/UserOrders.jsx
import React from "react";
import AdminTable from "@/components/admin/AdminTable";

export default function UserOrders() {
  const columns = [
    { name: "ORDER ID", uid: "id" },
    { name: "DATE", uid: "date" },
    { name: "TOTAL", uid: "total" },
    { name: "STATUS", uid: "status" },
  ];

  const data = [
    { id: "#1001", date: "2025-11-01", total: "₦45,000", status: "Delivered" },
    { id: "#1002", date: "2025-11-10", total: "₦15,500", status: "Processing" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      <AdminTable columns={columns} data={data} />
    </div>
  );
}
