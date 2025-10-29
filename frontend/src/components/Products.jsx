import React from "react";

export default function Products({ products, onAdd }) {
  if (!products || products.length === 0) {
    return (
      <p className="text-center text-gray-500 text-lg mt-4">
        No products available. Please check back later.
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((p) => (
        <div
          key={p._id || p.id}
          className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
        >
          <div className="h-32 bg-blue-50 flex items-center justify-center rounded">
            <span className="text-5xl">🛍️</span>
          </div>
          <h3 className="mt-3 font-semibold text-lg">{p.name || p.title}</h3>
          <p className="text-gray-600">
            ₹{p.price ? p.price.toFixed(2) : "0.00"}
          </p>
          <button
            className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            onClick={() => onAdd(p._id || p.id)} // ✅ works for both local DB & FakeStore API
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
