import {
  getAllBooking,
  getAllBokingById,
  createBooking,
  updateBookingStatus,
  addAddOnToBooking,
  updateBookingTherapist,
  assignyourself,
} from "@/controller/booking.controller";
import { withAuth } from "@/lib/helpers/withAuth";
import express from "express";

const router = express.Router();

router.get("/getAllBooking", withAuth, getAllBooking);
router.get("/getBookingById/:id", withAuth, getAllBokingById);
router.post("/createBooking", withAuth, createBooking);
router.put("/updateBookingStatus/:id", withAuth, updateBookingStatus);
router.patch("/update/:id", withAuth, () => {});
router.patch("/addBookingAddon/:id", withAuth, addAddOnToBooking);
router.patch("/addBookingTherapist/:id", withAuth, updateBookingTherapist);
router.patch("/asignyourself/:id", withAuth, assignyourself);
export default router;
