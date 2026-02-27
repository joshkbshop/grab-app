import {
  getAllServiceById,
  getAllServices,
  createService,
  updateSafeDelete,
  updateService,
} from "@/controller/service.controller";
import upload from "@/lib/helpers/useMulter";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";
const router = express.Router();

router.get("/getAllServices", getAllServices);
router.get("/getServiceById/:id", getAllServiceById);
router.post("/createService", withAuth, upload.single("image"), createService);
router.put("/updateService/:id", withAuth, updateService);
router.patch("/update/:id", withAuth, updateSafeDelete);

export default router;
