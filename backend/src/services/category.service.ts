import { CategoryModel } from "../models/category.model.js";

export const getAllCategories = async () =>
  CategoryModel.find().sort({ key: 1 }).lean();
