import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    possiblePoints: { type: Number, required: true },
  },
  { timestamps: true }
);

export const CategoryModel = mongoose.model("Category", schema);
