import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { genes } from "@db/schema";
import { eq, like, sql } from "drizzle-orm";

export const geneRouter = createRouter({
  list: publicQuery
    .input(z.object({
      chromosome: z.string().optional(),
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      let query = db.select().from(genes);
      if (input?.chromosome) {
        query = query.where(eq(genes.chromosome, input.chromosome)) as typeof query;
      }
      const items = await query.limit(input?.limit || 20).offset(input?.offset || 0);
      const count = await db.select({ count: sql<number>`count(*)` }).from(genes);
      return { items, total: count[0].count };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(genes).where(eq(genes.id, input.id)).limit(1);
      return rows[0] || null;
    }),

  search: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(genes)
        .where(like(genes.symbol, `%${input.query}%`))
        .limit(20);
    }),
});
