// src/components/Filters/PriceRange.jsx
import { priceRanges } from "@/config/filters";
import React from "react";

export default function PriceRange({ value, onChange }) {
  return (
    <div>
      <label className="block mb-2 font-semibold">Price</label>
      <select value={value?.label || ""} onChange={(e) => {
        const sel = priceRanges.find(p => p.label === e.target.value);
        onChange(sel || null);
      }} className="select select-bordered w-full">
        <option value="">All</option>
        {priceRanges.map(p => <option key={p.label} value={p.label}>{p.label}</option>)}
      </select>
    </div>
  );
}
