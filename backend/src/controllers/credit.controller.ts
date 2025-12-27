import { Request, Response } from "express";
import { getCredits } from "../services/credit.service.js";

export const getCreditsHandler = async (req: Request, res: Response) => {
  const categoryKey = req.query.categoryKey
    ? String(req.query.categoryKey)
    : undefined;
  const credits = await getCredits(categoryKey);
  res.json({ credits });
};
