import express from "express";
import {
  addProduct,
  getProductsByShop,
  updateProduct,
} from "../controllers/productController.js";
import protect from "../middlewares/auth.js";

const router = express.Router();

router.post("/", protect, addProduct);
router.get("/:shopId", getProductsByShop);
router.put("/:productId", protect, updateProduct);

export default router;
