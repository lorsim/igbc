import { CreditModel } from "../models/credit.model.js";

export const getCredits = async (categoryKey?: string) => {
  const filter = categoryKey ? { categoryKey } : {};
  return CreditModel.find(filter).sort({ categoryKey: 1, code: 1 }).lean();
};
