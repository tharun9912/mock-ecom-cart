import express from "express";

const router = express.Router();

// 🧍 Mock user ID and cart reference (shared from cartRoutes)
const mockUserId = 1;

// We'll use an in-memory cart reference (simple shared mock)
import { userCarts } from "./cartRoutes.js";

router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    const cart = userCarts[mockUserId] || [];

    if (!cart.length) {
      return res.status(400).json({ error: "Cart is empty!" });
    }

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const timestamp = new Date();

    const receipt = {
      id: `rcpt_${Date.now()}`,
      name,
      email,
      total,
      timestamp: timestamp.toISOString(),
    };

    // clear cart after checkout
    userCarts[mockUserId] = [];

    res.json({ receipt });
  } catch (err) {
    console.error("Checkout failed:", err.message);
    res.status(500).json({ error: "Checkout failed" });
  }
});

export default router;
