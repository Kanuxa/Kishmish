import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/userModel.js";
import mongoose from "mongoose";

// ---- Create New User ----
export const createUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.create({ email, password });
    res.status(200).json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
    console.log("Error creating User", e.message);
  }
  res.json({
    message: "Post a new user!",
  });
});

// ---- Get All Users ---
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({});
  res.status(200).json(users);
});

// ---- Get a User by ID ---
export const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ error: "User not found" });
  }

  const user = await User.findById(id);

  if (!user) {
    res.status(404).json({ error: "User not found" });
  }
  res.status(200).json(user);
});
