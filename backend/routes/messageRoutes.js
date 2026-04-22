import { Router } from "express";
import { getChatHistory } from "../controllers/messageController.js";

const router = Router();

router.get("/history", getChatHistory);

export default router;
