import { getAllUserLogById } from "@/controller/logs.controller";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();
router.get("/getUsersLogs/:id", withAuth, getAllUserLogById);

export default router;
