// src/components/Filters/SizeFilter.jsx
import React from "react";
import { sizeOptions } from "@/config/filters";

export default function SizeFilter({ selected = [], onChange }) {
  const toggle = (s) => onChange(selected.includes(s) ? selected.filter(x => x !== s) : [...selected, s]);
  return (
    <div>
      <label className="block mb-2 font-semibold">Sizes</label>
      <div className="flex gap-2 flex-wrap">
        {sizeOptions.map(s => (
          <button key={s} type="button" onClick={() => toggle(s)} className={`px-3 py-1 rounded border ${selected.includes(s) ? "bg-black text-white" : "bg-white"}`}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
