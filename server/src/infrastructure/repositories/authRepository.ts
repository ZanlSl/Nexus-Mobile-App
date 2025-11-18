import { prisma } from "../database/prisma";
import { AuthRepository } from "../../domain/repositories";
import { User } from "../../domain/entities";

export const authRepository: AuthRepository = {
  createUser: async ({ phoneNumber, name, password }) => {
    return prisma.user.create({ data: { phoneNumber, name, password } });
  },
  findUserByPhone: async (phoneNumber: string) => {
    return prisma.user.findUnique({ where: { phoneNumber } });
  },
  findUserById: async (id: string) => {
    return prisma.user.findUnique({ where: { id } });
  },
};
