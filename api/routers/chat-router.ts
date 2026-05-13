import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { chatSessions, chatMessages } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const chatRouter = createRouter({
  createSession: publicQuery
    .input(z.object({ userId: z.number(), userType: z.enum(["oauth", "local"]), title: z.string().optional() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(chatSessions).values({
        userId: input.userId,
        userType: input.userType,
        title: input.title || "New Session",
      }).returning();
      return result[0];
    }),

  getSessions: publicQuery
    .input(z.object({ userId: z.number(), userType: z.enum(["oauth", "local"]) }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(chatSessions)
        .where(eq(chatSessions.userId, input.userId))
        .orderBy(desc(chatSessions.createdAt));
    }),

  getMessages: publicQuery
    .input(z.object({ sessionId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(chatMessages)
        .where(eq(chatMessages.sessionId, input.sessionId))
        .orderBy(chatMessages.createdAt);
    }),

  sendMessage: publicQuery
    .input(z.object({
      sessionId: z.number(),
      content: z.string(),
      role: z.enum(["user", "assistant"]),
      references: z.any().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(chatMessages).values({
        sessionId: input.sessionId,
        content: input.content,
        role: input.role,
        references: input.references,
      }).returning();
      return result[0];
    }),

  deleteSession: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(chatMessages).where(eq(chatMessages.sessionId, input.id));
      await db.delete(chatSessions).where(eq(chatSessions.id, input.id));
      return { success: true };
    }),
});
