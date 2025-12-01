import { useState } from "react";
import AdminTable from "@/components/admin/AdminTable";
import AdminModal from "@/components/admin/AdminModal";
import { Link } from "react-router";

export default function ProductsList() {
  const [deleteModal, setDeleteModal] = useState({ open: false, product: null });

  const columns = [
    { name: "PRODUCT", uid: "name" },
    { name: "PRICE", uid: "price" },
    { name: "CATEGORY", uid: "category" },
  ];

  const data = [
    { id: 1, name: "Hoodie", price: "₦28,000", category: "Casual" },
    { id: 2, name: "Men's Jacket", price: "₦45,000", category: "Formal" },
  ];

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link to="/admin/products/create" className="btn btn-primary">Add Product</Link>
      </div>

      <AdminTable
        columns={columns}
        data={data}
        actions={(row) => (
          <div className="flex gap-3">
            <Link to={`/admin/products/${row.id}/edit`} className="text-blue-600 font-semibold">Edit</Link>
            <button
              className="text-red-600 font-semibold"
              onClick={() => setDeleteModal({ open: true, product: row })}
            >
              Delete
            </button>
          </div>
        )}
      />

      <AdminModal open={deleteModal.open} onClose={() => setDeleteModal({ open: false, product: null })}>
        <h2 className="text-lg font-bold">Delete Product</h2>
        <p className="mt-2">Are you sure you want to delete <b>{deleteModal.product?.name}</b>?</p>

        <button className="btn btn-error w-full mt-4">Yes, Delete</button>
      </AdminModal>
    </>
  );
}
