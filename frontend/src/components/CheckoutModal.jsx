import React, { useState } from "react";

export default function CheckoutModal({ onClose, onCheckout }) {
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.email.trim()) {
      setError("Please enter both name and email.");
      return;
    }
    setError("");
    onCheckout(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-xl w-96 p-6 relative">
        <h2 className="text-xl font-semibold mb-4 text-center">🧾 Checkout</h2>

        {error && (
          <div className="bg-red-100 text-red-700 border border-red-400 p-2 rounded mb-3 text-sm">
            {error}
          </div>
        )}

        <label className="block mb-2">
          Name:
          <input
            type="text"
            name="name"
            className="border p-2 w-full rounded mt-1"
            value={form.name}
            onChange={handleChange}
          />
        </label>

        <label className="block mb-4">
          Email:
          <input
            type="email"
            name="email"
            className="border p-2 w-full rounded mt-1"
            value={form.email}
            onChange={handleChange}
          />
        </label>

        <div className="flex justify-between mt-4">
          <button
            onClick={onClose}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Confirm Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
