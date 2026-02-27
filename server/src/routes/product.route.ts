import {
  createProduct,
  getAllProduct,
  updateSafeDelete,
  getProductById,
  updateProductDetails,
} from "@/controller/product.controller";
import upload from "@/lib/helpers/useMulter";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();

router.get("/getAllProduct", getAllProduct);
router.get("/getProductById/:id", getProductById);
router.post(
  "/createProduct",
  withAuth,
  upload.fields([{ name: "image", maxCount: 1 }]),
  createProduct
);
router.put(
  "/updateProduct/:id",
  withAuth,
  upload.fields([{ name: "image", maxCount: 1 }]),
  updateProductDetails
);
router.patch("/update/:id", withAuth, updateSafeDelete);

export default router;
