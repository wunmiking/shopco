// src/pages/admin/products/EditProduct.jsx
import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useQuery, useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import AdminProductForm from "@/components/admin/AdminProductForm";
import ErrorAlert from "@/components/ErrorAlert";
import { SuspenseUI } from "@/components/SuspenseUI";
import { productSchema } from "@/utils/dataSchema";
import { getASingleProduct, updateProduct } from "@/api/products";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  // --- React Hook Form setup
  const form = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      price: "",
      category: "",
      stock: "",
      sizes: "",
      colors: "",
      images: "",
      description: "",
      status: "active",
    },
  });

  const { reset, handleSubmit } = form;

  // --- Fetch Product
  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getASingleProduct(id),
    select: (res) => res?.data?.data,
  });

  // --- Update Product
  const mutation = useMutation({
    mutationFn: (payload) => updateProduct(id, payload),
    onSuccess: () => {
      toast.success("Product successfully updated!");
      navigate("/admin/products");
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Update failed");
    },
  });

  // --- Load product into form when fetched
  useEffect(() => {
    if (data) {
      reset({
        ...data,
        sizes: data.sizes?.join(", ") || "",
        colors: data.colors?.join(", ") || "",
        images: data.images?.join(", ") || "",
      });
    }
  }, [data, reset]);

  // --- Submit handler
  const onSubmit = (values) => {
    const payload = {
      ...values,
      price: Number(values.price),
      stock: Number(values.stock),

      sizes: values.sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),

      colors: values.colors
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),

      images: values.images
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean),
    };

    mutation.mutate(payload);
  };

  // --- Loading / Errors
  if (isLoading) return <SuspenseUI />;
  if (isError) return <ErrorAlert error="Failed to load product data" />;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <AdminProductForm
          form={form}
          isSubmitting={mutation.isPending}
          onSubmit={handleSubmit(onSubmit)}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
