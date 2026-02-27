import { getAllDeviceSession } from "@/controller/deviceSessions.controller";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();

router.get("/", withAuth, getAllDeviceSession);

export default router;
