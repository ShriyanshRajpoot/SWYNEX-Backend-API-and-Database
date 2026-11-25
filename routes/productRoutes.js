
import express from "express";
import { body } from "express-validator";

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

const productValidation = [
  body("name").trim().notEmpty().withMessage("Product name is required"),
  body("sku").trim().notEmpty().withMessage("SKU is required"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("quantity").isInt({ min: 0 }).withMessage("Quantity must be a non-negative integer"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a non-negative number")
];

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post("/", productValidation, validateRequest, createProduct);
router.put("/:id", productValidation, validateRequest, updateProduct);

router.delete("/:id", deleteProduct);

export default router;
