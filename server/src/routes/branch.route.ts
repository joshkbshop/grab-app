import { withAuth } from "@/lib/helpers/withAuth";
import {
  createBranch,
  getAllBranch,
  getBranchById,
  updateBranch,
  updateSeafeDelete,
} from "@/controller/branch.controller";
import express from "express";
import upload from "@/lib/helpers/useMulter";
const router = express.Router();

router.get("/getAllBranches", getAllBranch);
router.get("/getBranchById/:id", getBranchById);
router.post("/createBranch", withAuth, upload.single("image"), createBranch);
router.put("/updateBranch/:id", withAuth, updateBranch);
router.patch("/update/:id", withAuth, updateSeafeDelete);

export default router;
