
import React, { useState } from "react";

export default function Products() {
  const initialProducts = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Keyboard" },
    { id: 3, name: "Mouse" },
    { id: 4, name: "Monitor" },
  ];

  const [filter, setFilter] = useState("");
  const [grid, setGrid] = useState(true);

  const filteredProducts = initialProducts.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="section">
      <h2>Products</h2>

      <input
        type="text"
        placeholder="Filter products..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <button onClick={() => setGrid(!grid)}>
        Switch to {grid ? "List" : "Grid"} View
      </button>

      <div className={grid ? "grid" : "list"}>
        {filteredProducts.map((p) => (
          <div key={p.id} className="item">
            {p.name}
          </div>
        ))}
      </div>
    </div>
  );
}
