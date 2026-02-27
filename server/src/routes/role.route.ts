import { withAuth } from "@/lib/helpers/withAuth";
import {
  getAllRoles,
  getRoleById,
  createRole,
  updateSafeDelete,
  update,
} from "@/controller/role.controller";
import express from "express";
const router = express.Router();

router.get("/getAllRoles", withAuth, getAllRoles);
router.get("/getRoleById/:id", withAuth, getRoleById);
router.post("/createRole", withAuth, createRole);
router.put("/updateRole/:id", withAuth, update);
router.patch("/update/:id", withAuth, updateSafeDelete);

export default router;
