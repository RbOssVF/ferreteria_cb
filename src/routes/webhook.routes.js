import express from "express";
import { handleWebhook, verifyWebhook } from "../controllers/chatbot.controller.js";

const router = express.Router();

router.get("/", verifyWebhook);
router.post("/", handleWebhook);

export default router;