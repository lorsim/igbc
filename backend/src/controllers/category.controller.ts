import { Request, Response } from "express";
import { getAllCategories } from "../services/category.service.js";

export const getCategories = async (_: Request, res: Response) => {
  const categories = await getAllCategories();
  res.json({ categories });
};
