import express from "express";
import User from "../models/User.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import validateId from "../middlewares/validateId.js";
import AppError from "../middlewares/AppError.js";

const router = express.Router();

// GET /api/users
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const users = await User.find();
    res.json(users);
  })
);

// GET /api/users/:id
router.get(
  "/:id",
  validateId,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) throw new AppError("User not found", 404);
    res.json(user);
  })
);

// POST /api/users
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) throw new AppError("User needs { name, email, password }", 400);

    const created = await User.create({ name, email, password });
    res.status(201).json(created);
  })
);

// PATCH /api/users/:id (password فقط)
router.patch(
  "/:id",
  validateId,
  asyncHandler(async (req, res) => {
    const { password } = req.body;
    if (!password) throw new AppError("PATCH needs { password }", 400);

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { password },
      { new: true, runValidators: true }
    );

    if (!updated) throw new AppError("User not found", 404);
    res.json(updated);
  })
);

// DELETE /api/users/:id
router.delete(
  "/:id",
  validateId,
  asyncHandler(async (req, res) => {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) throw new AppError("User not found", 404);
    res.json({ message: "User deleted" });
  })
);

export default router;