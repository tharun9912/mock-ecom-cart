import { useState, useEffect } from "react";
import "./App.css";
import { addToCart, checkout, getCart, getProducts, removeFromCart } from "./api";
import Products from "./components/Products";
import Cart from "./components/Cart";
import CheckoutModal from "./components/CheckoutModal";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [receipt, setReceipt] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    const p = await getProducts();
    setProducts(p);
    setCart(await getCart());
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (productId) => {
    try {
      await addToCart(productId, 1);
      setCart(await getCart());
    } catch (err) {
      setError("Failed to add item to cart");
    }
  };

  const handleRemove = async (id) => {
    await removeFromCart(id);
    setCart(await getCart());
  };

  const handleCheckout = async ({ name, email }) => {
    try {
      const cartItems = cart.items.map((i) => ({ id: i._id || i.id }));
      const r = await checkout({ cartItems, name, email });
      setReceipt(r.receipt);
      setCart({ items: [], total: 0 });
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.error || "Checkout failed");
    }
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Vibe Commerce — Mock Cart</h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">{error}</div>
      )}

      {receipt && (
        <div className="bg-green-100 text-green-800 p-3 mb-3 rounded">
          ✅ Checkout Successful! <br />
          Receipt ID: {receipt.id} <br />
          Total: ₹{receipt.total} <br />
          Name: {receipt.name} <br />
          Email: {receipt.email} <br />
          Date: {new Date(receipt.timestamp).toLocaleString()}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Products products={products} onAdd={handleAdd} />
        </div>

        <div>
          <Cart
            cart={cart}
            onRemove={handleRemove}
            onCheckoutProceed={() => setShowModal(true)}
          />
        </div>
      </div>

      {showModal && (
        <CheckoutModal
          onClose={() => setShowModal(false)}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
}

export default App;
