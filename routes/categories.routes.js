import express from "express";
import Category from "../models/Category.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import AppError from "../middlewares/AppError.js";

const router = express.Router();

// GET /api/categories
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const categories = await Category.find();
    res.json(categories);
  })
);

// POST /api/categories
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name } = req.body;
    if (!name) throw new AppError("Category needs { name }", 400);

    const created = await Category.create({ name });
    res.status(201).json(created);
  })
);

export default router;