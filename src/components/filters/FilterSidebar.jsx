// src/components/Filters/FilterSidebar.jsx
import React from "react";
import { brands, fashionCategories } from "@/utils/constants";
import ColorFilter from "./ColorFilter";
import SizeFilter from "./SizeFilter";
import PriceRange from "./PriceRange";

export default function FilterSidebar({ filters, setFilters }) {
  // filters: { category, colors, sizes, priceRange, brand, sort }
  const update = (partial) => setFilters(prev => ({ ...prev, ...partial }));

  return (
    <aside className="w-64 p-4 bg-white rounded shadow hidden md:block">
      <div className="space-y-4">
        <div>
          <label className="block mb-2 font-semibold">Category</label>
          <select value={filters.category || ""} onChange={(e) => update({ category: e.target.value })} className="select select-bordered w-full">
            <option value="">All</option>
            {fashionCategories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-semibold">Brand</label>
          <select value={filters.brand || ""} onChange={(e) => update({ brand: e.target.value })} className="select select-bordered w-full">
            <option value="">All</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>

        <ColorFilter selected={filters.colors || []} onChange={(colors) => update({ colors })} />
        <SizeFilter selected={filters.sizes || [] } onChange={(sizes) => update({ sizes })} />
        <PriceRange value={filters.priceRange} onChange={(priceRange) => update({ priceRange })} />
      </div>
    </aside>
  );
}
