import express from "express";
import {
  createUserAccount,
  getAllUser,
  getAllUserById,
  updateSafeDelete,
  updateUserPassword,
  userActivation,
  userUpdateActivation,
} from "@/controller/user.controller";
import { withAuth } from "@/lib/helpers/withAuth";

const router = express.Router();

router.get("/getAllUsers", withAuth, getAllUser);
router.get("/getUserById/:id", withAuth, getAllUserById);
router.post("/createUser", createUserAccount);
router.put("/updateUser/:id", withAuth, () => {});
router.patch("/update/:id", withAuth, updateSafeDelete);
router.patch("/activate_account", userActivation);
router.patch("/updateStatus/:id", withAuth, userUpdateActivation);
router.patch("/userPassword/:id", withAuth, updateUserPassword);
export default router;
