import { Response } from "express";
import { conversationService } from "../../../application/services/conversationService";
import { AuthedRequest } from "../middleware/authMiddleware";

export const fetchConversations = async (req: AuthedRequest, res: Response) => {
  try {
    const conversations = await conversationService.fetchConversations(req.userId);
    return res.status(200).json({ conversations });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};

export const createGroup = async (req: AuthedRequest, res: Response) => {
  try {
    const conversation = await conversationService.createGroup(req.userId, req.body);
    return res.status(201).json({ conversation });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};
