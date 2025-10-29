import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:8000/api" });

export const getProducts = () => API.get("/products").then((r) => r.data);
export const getCart = () => API.get("/cart").then((r) => r.data);
export const addToCart = (productId, qty = 1) => API.post("/cart", { productId, qty }).then(r => r.data);
export const removeFromCart = (id) => API.delete(`/cart/${id}`).then(r => r.data);
export const checkout = ({ name, email }) => API.post("/checkout", { name, email }).then(r => r.data);
