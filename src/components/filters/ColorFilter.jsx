// src/components/Filters/ColorFilter.jsx
import React from "react";
import { colorOptions } from "@/config/filters";

export default function ColorFilter({ selected = [], onChange }) {
  const toggle = (name) => {
    if (selected.includes(name)) onChange(selected.filter(s => s !== name));
    else onChange([...selected, name]);
  };

  return (
    <div>
      <label className="block mb-2 font-semibold">Colors</label>
      <div className="flex flex-wrap gap-2">
        {colorOptions.map(c => (
          <button
            key={c.name}
            onClick={() => toggle(c.name)}
            type="button"
            className={`px-3 py-1 rounded-full border ${selected.includes(c.name) ? "bg-black text-white" : "bg-white"}`}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
