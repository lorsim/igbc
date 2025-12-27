import express from "express";
import cors from "cors";
import { registerRoutes } from "./routes/index.js";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  registerRoutes(app);

  return app;
};
