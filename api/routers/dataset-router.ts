import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { datasets } from "@db/schema";
import { eq, like, and, sql } from "drizzle-orm";

export const datasetRouter = createRouter({
  list: publicQuery
    .input(z.object({
      dataType: z.string().optional(),
      organism: z.string().optional(),
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];
      if (input?.dataType) {
        conditions.push(eq(datasets.dataType, input.dataType as "rnaseq" | "wgs" | "proteomics" | "imaging" | "clinical" | "multiomics"));
      }
      if (input?.organism) {
        conditions.push(eq(datasets.organism, input.organism));
      }
      const where = conditions.length > 0 ? and(...conditions) : undefined;
      const items = await db.select().from(datasets).where(where).limit(input?.limit || 20).offset(input?.offset || 0);
      const count = await db.select({ count: sql<number>`count(*)` }).from(datasets).where(where);
      return { items, total: count[0].count };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(datasets).where(eq(datasets.id, input.id)).limit(1);
      return rows[0] || null;
    }),

  search: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(datasets).where(like(datasets.title, `%${input.query}%`)).limit(20);
    }),

  getStats: publicQuery.query(async () => {
    const db = getDb();
    const total = await db.select({ count: sql<number>`count(*)` }).from(datasets);
    const byType = await db.select({
      type: datasets.dataType,
      count: sql<number>`count(*)`,
    }).from(datasets).groupBy(datasets.dataType);
    return { total: total[0].count, byType };
  }),
});
