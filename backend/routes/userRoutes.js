import express from "express";
import {
  registerUser,
  getAllUsers,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.get("/", getAllUsers);
router.delete("/:id", deleteUser);

export default router;
