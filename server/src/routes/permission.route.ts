import {
  createPermission,
  getAllPermission,
  connectRolePermission,
  getPermissionByRoleId,
} from "@/controller/permission.controller";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();

router.get("/getAllPermissions", withAuth, getAllPermission);
router.get("/getPermissionByRoleId", getPermissionByRoleId);
router.post("/createPermission", withAuth, createPermission);
router.patch("/adrolepermission/:id", withAuth, connectRolePermission);

export default router;
