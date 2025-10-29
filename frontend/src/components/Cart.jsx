import React from "react";

export default function Cart({ cart, onRemove, onCheckoutProceed }) {
  // Safe defaults in case cart is undefined
  const items = cart?.items || [];
  const total = cart?.total || 0;

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-3">🛒 Your Cart</h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Cart is empty</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id || item._id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-600">
                  {item.qty} × ₹{item.price?.toFixed(2) || 0}
                </p>
              </div>
              <button
                className="text-red-600 hover:underline"
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 font-semibold text-lg text-right">
        Total: ₹{total.toFixed(2)}
      </div>

      {items.length > 0 && (
        <button
          className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          onClick={onCheckoutProceed}
        >
          Proceed to Checkout
        </button>
      )}
    </div>
  );
}
