import { Router } from "express";
import {
  createAssessmentHandler,
  getAssessmentHandler,
} from "../controllers/assessment.controller.js";

export const assessmentRouter = Router();

assessmentRouter.post("/", createAssessmentHandler);
assessmentRouter.get("/:id", getAssessmentHandler);
