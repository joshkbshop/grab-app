import {
  createApplication,
  getAllApplication,
  getApplicationById,
  updateApplicationRemarks,
  updateApplicationStatus,
} from "@/controller/application.controller";
import upload from "@/lib/helpers/useMulter";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();

router.get("/getAllApplications", withAuth, getAllApplication);
router.get("/getApplicationById/:id", withAuth, getApplicationById);
router.post(
  "/createApplications",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "certificates", maxCount: 20 },
  ]),
  createApplication
);
router.put("/updateApplicationStatus/:id", withAuth, updateApplicationStatus);
router.put("/updateApplicationRemarks/:id", withAuth, updateApplicationRemarks);

export default router;
