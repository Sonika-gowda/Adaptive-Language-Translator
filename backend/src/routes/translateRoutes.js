import { Router } from "express";
import { translateText } from "../controllers/translateController.js";

const router = Router();

router.post("/translate", translateText);

export default router;
