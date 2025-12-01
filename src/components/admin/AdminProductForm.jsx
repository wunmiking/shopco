// src/admin/components/AdminProductForm.jsx
import { productGenders, productMaterials } from "@/config/productAttributes";
import { fashionCategories } from "@/utils/constants";
import { productSchema } from "@/utils/dataSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";

export default function AdminProductForm ({ defaultValues = {}, onSubmit, submitLabel = "Save" }) {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues,
  });
return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input {...register("title")} className="input input-bordered w-full" />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Price (NGN)</label>
          <input type="number" {...register("price")} className="input input-bordered w-full" />
          {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Stock</label>
          <input type="number" {...register("stock")} className="input input-bordered w-full" />
          {errors.stock && <p className="text-red-500 text-sm">{errors.stock.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Category</label>
        <select {...register("category")} className="select select-bordered w-full">
          {fashionCategories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Gender</label>
        <select {...register("gender")} className="select select-bordered w-full">
          {productGenders.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Material</label>
        <select {...register("material")} className="select select-bordered w-full">
          {productMaterials.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Thumbnail URL</label>
        <input {...register("thumbnail")} className="input input-bordered w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium">Images (comma separated URLs)</label>
        <input {...register("images")} className="input input-bordered w-full" />
        <p className="text-xs text-gray-500">Enter URLs separated by commas</p>
      </div>

      <div>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );

}