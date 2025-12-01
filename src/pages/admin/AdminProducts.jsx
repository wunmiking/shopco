// src/pages/admin/products/AdminProducts.jsx
import React, { useState } from "react";
import AdminTable from "@/components/admin/AdminTable";
import AdminModal from "@/components/admin/AdminModal";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getFashionProducts, deleteProduct } from "@/api/products";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function AdminProducts() {
  const qc = useQueryClient();
  const [deleteModal, setDeleteModal] = useState({ open: false, item: null });

  const { data: products = [], isLoading, isError } = useQuery({
    queryKey: ["admin_products"],
    queryFn: () => getFashionProducts(100),
    staleTime: 1000 * 60,
  });

  const del = useMutation({
    mutationFn: (id) => deleteProduct(id),
    onSuccess: () => {
      toast.success("Product deleted");
      qc.invalidateQueries({ queryKey: ["admin_products"] });
    },
    onError: () => toast.error("Failed to delete"),
  });

  // show simple loading / error UI (read isLoading / isError here)
  if (isLoading) return <div className="p-4">Loading products...</div>;
  if (isError) return <div className="p-4 text-red-600">Failed to load products</div>;

  const columns = [
    { name: "PRODUCT", uid: "title" },
    { name: "PRICE", uid: (row) => `₦${(row.price*1000).toLocaleString()}` },
    { name: "ACTION", uid: "action" },
  ];

  const rows = products.map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    action: (
      <div className="flex gap-3">
        <Link to={`/admin/products/edit/${p.id}`} className="text-blue-600">Edit</Link>
        <button onClick={() => setDeleteModal({ open: true, item: p })} className="text-red-600">Delete</button>
      </div>
    ),
  }));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link to="/admin/products/add" className="btn btn-primary">Add Product</Link>
      </div>

      <div className="bg-white rounded-lg p-4 shadow">
        <AdminTable columns={columns} data={rows} />
      </div>

      <AdminModal open={deleteModal.open} onClose={() => setDeleteModal({ open: false, item: null })}>
        <h3 className="text-lg font-semibold">Delete product</h3>
        <p className="mt-2">Are you sure you want to delete <b>{deleteModal.item?.title}</b>?</p>
        <div className="mt-4">
          <button
            className="btn btn-error w-full"
            onClick={() => deleteModal.item && del.mutate(deleteModal.item.id)}
          >
            {del.isLoading ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </AdminModal>
    </div>
  );
}
