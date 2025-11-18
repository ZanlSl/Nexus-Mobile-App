import { ReceiptRepository } from "../../domain/repositories";
import { prisma } from "../database/prisma";

export const receiptRepository: ReceiptRepository = {
  createReceipts: async (messageId, entries) => {
    if (!entries.length) return;
    await prisma.messageReceipt.createMany({
      data: entries.map((entry) => ({
        messageId,
        userId: entry.userId,
        status: entry.status,
      })),
      skipDuplicates: true,
    });
  },
  updateReceiptStatus: async (messageId, userId, status) => {
    await prisma.messageReceipt.upsert({
      where: { messageId_userId: { messageId, userId } },
      update: { status },
      create: { messageId, userId, status },
    });
  },
  getReceipts: async (messageId) => {
    const receipts = await prisma.messageReceipt.findMany({
      where: { messageId },
      select: { userId: true, status: true },
    });
    return receipts;
  },
};
