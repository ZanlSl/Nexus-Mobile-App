import { Router } from "express";
import { register, login, authenticateToken } from "../interfaces/http/controllers/authController";
import { fetchConversations, createGroup } from "../interfaces/http/controllers/conversationController";
import { fetchMessages, sendMessage } from "../interfaces/http/controllers/messageController";
import { authMiddleware } from "../interfaces/http/middleware/authMiddleware";

export const router = Router();

router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/auth/me", authenticateToken);

router.use(authMiddleware);
router.get("/conversations", fetchConversations);
router.post("/conversations/group", createGroup);
router.get("/conversations/:conversationId/messages", fetchMessages);
router.post("/conversations/:conversationId/messages", sendMessage);
