import express from "express";
import {
  createShop,
  getShops,
  getShopById,
  updateShop,
} from "../controllers/shopController.js";

import protect from "../middlewares/auth.js";
const router = express.Router();

router.post("/", protect, createShop);
router.get("/", getShops);
router.get("/:id", getShopById);
router.put("/:id", protect, updateShop);

export default router;
