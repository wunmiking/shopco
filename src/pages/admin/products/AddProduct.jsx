// src/pages/admin/products/AddProduct.jsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { createProduct } from "@/api/products";
import { fashionCategories, productSizes, productColors } from "@/config/shopConstants";
import { productSchema } from "@/utils/dataSchema";
import { useForm } from "react-hook-form";

export default function AddProduct() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: "",
      category: "",
      stock: "",
      status: "active",
      images: "",
      sizes: [],
      colors: [],
      tags: "",
    }
  });

  const mutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      toast.success("Product created successfully!");
      reset();
      navigate("/admin/products");
    },
    onError: (err) => {
      console.log(err);
      toast.error(err?.response?.data?.message || "Failed to create product");
    }
  });

  const onSubmit = (data) => {
    const payload = {
      ...data,
      price: Number(data.price),
      stock: Number(data.stock),
      images: data.images
        .split(",")
        .map((img) => img.trim())
        .filter(Boolean),
      tags: data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    mutation.mutate(payload);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Add New Product</h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-3xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          {/* Product Name */}
          <div>
            <label className="block font-medium">Product Name</label>
            <input
              {...register("name")}
              className="input w-full mt-1"
              placeholder="e.g. Denim Jacket"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          {/* Price */}
          <div>
            <label className="block font-medium">Price (₦)</label>
            <input
              {...register("price")}
              type="number"
              className="input w-full mt-1"
              placeholder="e.g. 25000"
            />
            {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
          </div>

          {/* Stock */}
          <div>
            <label className="block font-medium">Stock Quantity</label>
            <input
              {...register("stock")}
              type="number"
              className="input w-full mt-1"
            />
            {errors.stock && <p className="text-red-500 text-sm">{errors.stock.message}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block font-medium">Category</label>
            <select {...register("category")} className="input w-full mt-1">
              <option value="">Select Category</option>
              {fashionCategories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
          </div>

          {/* Sizes */}
          <div>
            <label className="block font-medium">Available Sizes</label>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {productSizes.map((size) => (
                <label key={size} className="flex gap-2">
                  <input type="checkbox" value={size} {...register("sizes")} />
                  {size}
                </label>
              ))}
            </div>
            {errors.sizes && <p className="text-red-500 text-sm">{errors.sizes.message}</p>}
          </div>

          {/* Colors */}
          <div>
            <label className="block font-medium">Available Colors</label>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {productColors.map((color) => (
                <label key={color} className="flex gap-2">
                  <input type="checkbox" value={color} {...register("colors")} />
                  {color}
                </label>
              ))}
            </div>
            {errors.colors && <p className="text-red-500 text-sm">{errors.colors.message}</p>}
          </div>

          {/* Images */}
          <div>
            <label className="block font-medium">Product Images (comma-separated)</label>
            <input
              {...register("images")}
              className="input w-full mt-1"
              placeholder="e.g. https://img1.jpg, https://img2.jpg"
            />
            {errors.images && <p className="text-red-500 text-sm">{errors.images.message}</p>}
          </div>

          {/* Tags */}
          <div>
            <label className="block font-medium">Tags (comma-separated)</label>
            <input
              {...register("tags")}
              className="input w-full mt-1"
              placeholder="e.g. trendy, summer"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium">Description</label>
            <textarea
              {...register("description")}
              className="textarea w-full mt-1"
              placeholder="Write product details here..."
              rows={4}
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="btn btn-primary w-full"
          >
            {mutation.isPending ? "Creating..." : "Create Product"}
          </button>

        </form>
      </div>
    </div>
  );
}
