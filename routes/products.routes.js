import express from "express";
import Product from "../models/product.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import validateId from "../middlewares/validateId.js";
import AppError from "../middlewares/AppError.js";

const router = express.Router();


router.get(
  "/",
  asyncHandler(async (req, res) => {
    const products = await Product.find();
    res.json(products);
  })
);


router.get(
  "/:id",
  validateId,
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) throw new AppError("Product not found", 404);
    res.json(product);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, price, categoryId } = req.body;
    if (!name || price === undefined || !categoryId) {
      throw new AppError("POST requires { name, price, categoryId }", 400);
    }
    const created = await Product.create({ name, price, categoryId });
    res.status(201).json(created);
  })
);


router.put(
  "/:id",
  validateId,
  asyncHandler(async (req, res) => {
    const { name, price, categoryId } = req.body;
    if (name === undefined || price === undefined || categoryId === undefined) {
      throw new AppError("PUT requires { name, price, categoryId }", 400);
    }

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, categoryId },
      { new: true, runValidators: true }
    );

    if (!updated) throw new AppError("Product not found", 404);
    res.json(updated);
  })
);


router.patch(
  "/:id",
  validateId,
  asyncHandler(async (req, res) => {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) throw new AppError("Product not found", 404);
    res.json(updated);
  })
);


router.delete(
  "/:id",
  validateId,
  asyncHandler(async (req, res) => {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) throw new AppError("Product not found", 404);
    res.json({ message: "Product deleted" });
  })
);

export default router;