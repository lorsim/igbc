import { Router } from "express";
import { getCreditsHandler } from "../controllers/credit.controller.js";

export const creditRouter = Router();

creditRouter.get("/", getCreditsHandler);
