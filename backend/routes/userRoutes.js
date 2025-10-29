import express from "express";

const router = express.Router();

// 🧍 Mock user data
const mockUser = {
  id: 1,
  name: "mock user",
  email: "mock45@gmail.com",
};

router.get("/", (req, res) => {
  res.json(mockUser);
});

export default router;
