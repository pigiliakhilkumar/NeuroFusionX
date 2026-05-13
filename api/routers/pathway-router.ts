import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { pathways } from "@db/schema";
import { eq, like, sql } from "drizzle-orm";

export const pathwayRouter = createRouter({
  list: publicQuery
    .input(z.object({
      category: z.string().optional(),
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      let query = db.select().from(pathways);
      if (input?.category) {
        query = query.where(eq(pathways.category, input.category)) as typeof query;
      }
      const items = await query.limit(input?.limit || 20).offset(input?.offset || 0);
      const count = await db.select({ count: sql<number>`count(*)` }).from(pathways);
      return { items, total: count[0].count };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(pathways).where(eq(pathways.id, input.id)).limit(1);
      return rows[0] || null;
    }),

  search: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(pathways).where(like(pathways.name, `%${input.query}%`)).limit(20);
    }),
});
