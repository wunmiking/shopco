// src/pages/admin/Users.jsx
import React from "react";
import AdminTable from "@/components/admin/AdminTable";

export default function AdminUsers() {
  const columns = [
    { name: "NAME", uid: "name" },
    { name: "EMAIL", uid: "email" },
    { name: "ROLE", uid: "role" },
  ];

  const data = [
    { id: 1, name: "Admin", email: "admin@shopco.local", role: "admin" },
    { id: 2, name: "Customer", email: "customer@shopco.local", role: "customer" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <AdminTable columns={columns} data={data} />
    </div>
  );
}
