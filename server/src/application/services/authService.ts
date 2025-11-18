import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { authRepository } from "../../infrastructure/repositories/authRepository";
import { config } from "../../config";

const registerSchema = z.object({
  phoneNumber: z.string().min(8),
  name: z.string().min(2),
  password: z.string().min(6),
});

const loginSchema = z.object({
  phoneNumber: z.string(),
  password: z.string(),
});

const sanitizeUser = (user: { password: string; [key: string]: any }) => {
  const { password, ...rest } = user;
  return rest;
};

const generateToken = (userId: string) =>
  jwt.sign({ sub: userId }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

export const authService = {
  register: async (payload: unknown) => {
    const data = registerSchema.parse(payload);
    const existing = await authRepository.findUserByPhone(data.phoneNumber);
    if (existing) {
      throw new Error("Phone number already registered");
    }
    const hashed = await bcrypt.hash(data.password, 10);
    const user = await authRepository.createUser({ ...data, password: hashed });
    const token = generateToken(user.id);
    return { user: sanitizeUser(user), token };
  },
  login: async (payload: unknown) => {
    const data = loginSchema.parse(payload);
    const user = await authRepository.findUserByPhone(data.phoneNumber);
    if (!user) {
      throw new Error("Invalid credentials");
    }
    const valid = await bcrypt.compare(data.password, user.password);
    if (!valid) {
      throw new Error("Invalid credentials");
    }
    const token = generateToken(user.id);
    return { user: sanitizeUser(user), token };
  },
  authenticate: async (token: string | undefined) => {
    if (!token) {
      throw new Error("Missing token");
    }
    const decoded = jwt.verify(token, config.jwtSecret) as { sub: string };
    const user = await authRepository.findUserById(decoded.sub);
    if (!user) {
      throw new Error("User not found");
    }
    return sanitizeUser(user);
  },
};
