import mongoose from "mongoose";

const selectionSchema = new mongoose.Schema(
  {
    creditId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Credit",
      required: true,
    },
    bucket: { type: String, enum: ["YES", "MAYBE", "NO"], required: true },
    notes: { type: String, default: "" },
  },
  { _id: false }
);

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    certificationLevel: {
      type: String,
      enum: ["Certified", "Silver", "Gold", "Platinum"],
      required: true,
    },
    selections: { type: [selectionSchema], default: [] },
  },
  { timestamps: true }
);

export const AssessmentModel = mongoose.model("Assessment", schema);
