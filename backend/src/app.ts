import express from "express";
import cors from "cors";
import categoryRouter from "./routes/category.routes.js";
import creditRouter from "./routes/credit.routes.js";
import assessmentRouter from "./routes/assessment.routes.js";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api/categories", categoryRouter);
  app.use("/api/credits", creditRouter);
  app.use("/api/assessments", assessmentRouter);

  return app;
};
