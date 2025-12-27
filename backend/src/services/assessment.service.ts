import { AssessmentModel } from "../models/assessment.model.js";

export const createAssessment = async (payload: any) =>
  AssessmentModel.create(payload);

export const getAssessmentById = async (id: string) => {
  const doc = await AssessmentModel.findById(id).lean();
  if (!doc) throw new Error("NOT_FOUND");
  return doc;
};
