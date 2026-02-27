import {
  createSurvey,
  getAllSurveys,
  getSurveyById,
} from "@/controller/survey.controller";
import { withAuth } from "@/lib/helpers/withAuth";
import { Router } from "express";

const router = Router();

router.get("/getAllSurveys", withAuth, getAllSurveys);
router.get("/getSurveyById/:id", getSurveyById);
router.put("/createSurvey/:id", createSurvey);

export default router;
