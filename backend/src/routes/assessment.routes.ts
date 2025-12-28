import { Router } from "express";
import {
  createAssessmentHandler,
  getAssessmentHandler,
} from "../controllers/assessment.controller.js";

const router = Router();

router.post("/", createAssessmentHandler);
router.get("/:id", getAssessmentHandler);

export default router;
