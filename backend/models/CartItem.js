import mongoose from "mongoose";

const CartItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  qty: { type: Number, default: 1 },
  userId: { type: String, default: "mockUser1" }, // ✅ added mock user field
});

export default mongoose.model("CartItem", CartItemSchema);
