import express from "express";
import {
  addToCart,
  getUserCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.route("/").get(getUserCart).post(addToCart).delete(clearCart);
router.route("/item").put(updateCartItem);
router.route("/item/:productId").delete(removeCartItem);

export default router;
