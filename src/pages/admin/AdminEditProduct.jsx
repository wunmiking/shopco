// src/admin/pages/AdminEditProduct.jsx
import React, { useEffect, useState } from "react";
import { getASingleProduct, updateProduct } from "@/api/products";
import { useParams, useNavigate } from "react-router";
import { toast } from "sonner";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminProductForm from "@/components/admin/AdminProductForm";

export default function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await getASingleProduct(id);
        if (!mounted) return;
        // ensure images come as comma separated for form
        setProduct({ ...res, images: (res.images || []).join(", ") });
      } catch {
        toast.error("Failed to fetch product");
      } finally {
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, images: (data.images || "").split(",").map(s => s.trim()).filter(Boolean) };
      await updateProduct(id, payload);
      toast.success("Updated");
      navigate("/admin/products");
    } catch {
      toast.error("Update failed");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
        <div className="max-w-3xl bg-white p-6 rounded shadow">
          <AdminProductForm defaultValues={product} onSubmit={onSubmit} submitLabel="Update Product" />
        </div>
      </main>
    </div>
  );
}
