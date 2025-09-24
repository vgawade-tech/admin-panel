import React from "react";

export default function SearchFilter({ states = [], selectedState, setSelectedState }) {
  // Only render if states array is not empty
  if (!states || states.length === 0) return null;

  return (
    <div>
      {/* State Filter */}
      <label className="block mb-1 text-sm font-medium">State</label>
      <select
        className="border rounded-md px-3 py-2"
        value={selectedState}
        onChange={(e) => setSelectedState(e.target.value)}
      >
        {states.map((s, idx) => (
          <option key={idx} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}
