import express from "express";
import {
  getAllProduct,
  createProduct,
  getProductById,
} from "../controllers/productController.js";
import upload from "../middleware/multer.js";

const router = express.Router();

router.route("/").get(getAllProduct).post(createProduct);

router.route("/:id").get(getProductById);

export default router;
