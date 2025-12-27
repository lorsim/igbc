import { Request, Response } from "express";
import { createAssessmentSchema } from "../validators/assessment.schema.js";
import {
  createAssessment,
  getAssessmentById,
} from "../services/assessment.service.js";

export const createAssessmentHandler = async (req: Request, res: Response) => {
  const payload = createAssessmentSchema.parse(req.body);
  const assessment = await createAssessment(payload);
  res.status(201).json({ assessment });
};

export const getAssessmentHandler = async (req: Request, res: Response) => {
  try {
    const assessment = await getAssessmentById(req.params.id);
    res.json({ assessment });
  } catch (error: any) {
    if (error?.message === "NOT_FOUND")
      return res.status(404).json({ error: "Assessment not found" });
    throw error;
  }
};
