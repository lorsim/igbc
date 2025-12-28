import { Router } from "express";
import { getCreditsHandler } from "../controllers/credit.controller.js";

const router = Router();

router.get("/", getCreditsHandler);

export default router;
