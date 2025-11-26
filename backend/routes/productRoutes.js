import express from "express";
import Product from "../models/productModel.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error });
  }
});

// GET one random in-stock product
router.get("/random", async (req, res) => {
  try {
    const products = await Product.find({ inStock: true });
    if (!products.length) {
      return res.status(404).json({ message: "No in-stock products available" });
    }
    const random = products[Math.floor(Math.random() * products.length)];
    res.json(random);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch random product", error });
  }
});

export default router;
