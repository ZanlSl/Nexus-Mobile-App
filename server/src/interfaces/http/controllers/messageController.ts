import { Response } from "express";
import { messageService } from "../../../application/services/messageService";
import { AuthedRequest } from "../middleware/authMiddleware";

export const fetchMessages = async (req: AuthedRequest, res: Response) => {
  try {
    const { conversationId } = req.params;
    const messages = await messageService.fetchMessages(conversationId, req.userId);
    return res.status(200).json({ messages });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};

export const sendMessage = async (req: AuthedRequest, res: Response) => {
  try {
    const { conversationId } = req.params;
    const message = await messageService.sendMessage(conversationId, req.userId, req.body);
    return res.status(201).json({ message });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};
