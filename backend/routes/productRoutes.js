import express from "express";
import axios from "axios";

const router = express.Router();

// ✅ Get products from Fake Store API
router.get("/", async (req, res) => {
  try {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    res.json(data);
  } catch (err) {
    console.error("Error fetching products:", err.message);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

export default router;
