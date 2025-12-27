import "dotenv/config";
import { connectDb } from "../config/db.js";
import { CategoryModel } from "../models/category.model.js";
import { CreditModel } from "../models/credit.model.js";
import { igbcSeed } from "./igbc.data.js";

const run = async () => {
  try {
    await connectDb();

    await CategoryModel.deleteMany({});
    await CreditModel.deleteMany({});

    await CategoryModel.insertMany(igbcSeed.categories);
    await CreditModel.insertMany(igbcSeed.credits);
  } catch (e) {
    console.error("Seeding failed:", e);
    process.exit(1);
  }

  console.log("Seed completed");
};

run().then(() => process.exit(0));
