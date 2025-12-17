import express from "express";
import {
  placeOrder,
  getAllOrders,
  deleteOrder
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", placeOrder);
router.get("/", getAllOrders);
router.delete("/:id", deleteOrder);

export default router;
