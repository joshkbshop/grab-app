import { updateSeafeDelete } from "@/controller/branch.controller";
import {
  getAllCategory,
  createaCategory,
  getCategoryId,
  updateSafeDelete,
} from "@/controller/category.controller";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();

router.get("/getAllCategories", withAuth, getAllCategory);
router.get("/getCategoryById/:id", withAuth, getCategoryId);
router.post("/createCategory", withAuth, createaCategory);
router.patch("/update/:id", withAuth, updateSeafeDelete);
router.patch("/updateCategory/:id", () => {});

export default router;
