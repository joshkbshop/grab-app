import {
  getProfileByUserID,
  updateProfile,
  updateProfileAvatar,
  updateProfileStatus,
} from "@/controller/profile.controller";
import upload from "@/lib/helpers/useMulter";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();

router.get("/getProfileById/:id", withAuth, getProfileByUserID);
router.patch("/updateProfielStatus/:id", withAuth, updateProfileStatus);
router.patch(
  "/updateAvatar/:id",
  withAuth,
  upload.single("avatar"),
  updateProfileAvatar,
);
router.put("/updatePersonalInformation/:id", withAuth, updateProfile);
export default router;
