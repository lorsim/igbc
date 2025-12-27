import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    categoryKey: { type: String, required: true },
    code: { type: String, required: true },
    title: { type: String, required: true },
    maxPoints: { type: Number, default: null },
    isRequired: { type: Boolean, default: false },
  },
  { timestamps: true }
);

schema.index({ categoryKey: 1, code: 1 }, { unique: true });

export const CreditModel = mongoose.model("Credit", schema);
