import type { Express } from "express";
import { Router } from "express";
import { categoryRouter } from "./category.routes.js";
import { creditRouter } from "./credit.routes.js";
import { assessmentRouter } from "./assessment.routes.js";

export const registerRoutes = (app: Express) => {
  const api = Router();

  api.use("/categories", categoryRouter);
  api.use("/credits", creditRouter);
  api.use("/assessments", assessmentRouter);

  app.use("/api", api);
};
