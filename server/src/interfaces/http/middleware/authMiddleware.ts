import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../../../config";
import { authRepository } from "../../../infrastructure/repositories/authRepository";

export type AuthedRequest = Request & { userId: string };

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Missing authorization header" });
    }
    const token = header.replace("Bearer ", "");
    const decoded = jwt.verify(token, config.jwtSecret) as { sub: string };
    const user = await authRepository.findUserById(decoded.sub);
    if (!user) {
      return res.status(401).json({ message: "Invalid token" });
    }
    (req as AuthedRequest).userId = user.id;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
