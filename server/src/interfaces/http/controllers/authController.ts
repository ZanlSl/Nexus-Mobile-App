import { Request, Response } from "express";
import { authService } from "../../../application/services/authService";

export const register = async (req: Request, res: Response) => {
  try {
    const result = await authService.register(req.body);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await authService.login(req.body);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(401).json({ message: (error as Error).message });
  }
};

export const authenticateToken = async (req: Request, res: Response) => {
  try {
    const header = req.headers.authorization?.replace("Bearer ", "");
    const user = await authService.authenticate(header);
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(401).json({ message: (error as Error).message });
  }
};
