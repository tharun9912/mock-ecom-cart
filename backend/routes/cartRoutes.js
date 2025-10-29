import express from "express";
import axios from "axios";

const router = express.Router();

//  Mock user
const mockUserId = 1;

// 🛒 In-memory user carts 
export const userCarts = {
  [mockUserId]: [],
};

//  Get cart
router.get("/", (req, res) => {
  const cart = userCarts[mockUserId] || [];
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  res.json({ items: cart, total });
});

//  Add to cart
router.post("/", async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId) {
      return res.status(400).json({ error: "Product ID required" });
    }

    const { data: product } = await axios.get(
      `https://fakestoreapi.com/products/${productId}`
    );

    const cart = userCarts[mockUserId] || [];
    const existing = cart.find((i) => i.id === product.id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.title,
        price: product.price, // ✅ ensure price included
        image: product.image,
        qty,
      });
    }

    userCarts[mockUserId] = cart;
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    res.json({ items: cart, total });
  } catch (err) {
    console.error("Add to cart failed:", err.message);
    res.status(500).json({ error: "Add to cart failed" });
  }
});

//  Remove item from cart
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  let cart = userCarts[mockUserId] || [];

  //  Fix remove by ensuring matching type
  cart = cart.filter((i) => i.id !== id);
  userCarts[mockUserId] = cart;

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  res.json({ items: cart, total });
});

export default router;
