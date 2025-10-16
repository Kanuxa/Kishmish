import express from "express";
import { createUser, getAllUsers } from "../controller/userController.js";

const router = express.Router();

router.route("/").post(createUser).get(getAllUsers);

router.get("/:id", (req, res) => {
  res.json({
    message: "Get a user!",
  });
});

router.delete("/:id", (req, res) => {
  res.json({
    message: "Delete a user!",
  });
});

router.patch("/:id", (req, res) => {
  res.json({
    message: "Update a user!",
  });
});

export default router;
