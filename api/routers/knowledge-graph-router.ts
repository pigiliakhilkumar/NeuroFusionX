import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { knowledgeGraph } from "@db/schema";
import { eq, and, sql } from "drizzle-orm";

export const knowledgeGraphRouter = createRouter({
  getNeighbors: publicQuery
    .input(z.object({
      sourceId: z.number(),
      sourceType: z.string(),
      relationType: z.string().optional(),
    }))
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [
        eq(knowledgeGraph.sourceId, input.sourceId),
        eq(knowledgeGraph.sourceType, input.sourceType as any),
      ];
      if (input.relationType) {
        conditions.push(eq(knowledgeGraph.relationType, input.relationType));
      }
      return db.select().from(knowledgeGraph).where(and(...conditions)).limit(50);
    }),

  getStats: publicQuery.query(async () => {
    const db = getDb();
    const total = await db.select({ count: sql<number>`count(*)` }).from(knowledgeGraph);
    const byRelation = await db.select({
      type: knowledgeGraph.relationType,
      count: sql<number>`count(*)`,
    }).from(knowledgeGraph).groupBy(knowledgeGraph.relationType);
    return { total: total[0].count, byRelation };
  }),
});
