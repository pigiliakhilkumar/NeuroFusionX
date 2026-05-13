import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { publications } from "@db/schema";
import { eq, like, and, sql, desc } from "drizzle-orm";

export const publicationRouter = createRouter({
  list: publicQuery
    .input(z.object({
      year: z.number().optional(),
      journal: z.string().optional(),
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];
      if (input?.year) conditions.push(eq(publications.year, input.year));
      if (input?.journal) conditions.push(eq(publications.journal, input.journal));
      const where = conditions.length > 0 ? and(...conditions) : undefined;
      const items = await db.select().from(publications).where(where)
        .orderBy(desc(publications.year))
        .limit(input?.limit || 20).offset(input?.offset || 0);
      const count = await db.select({ count: sql<number>`count(*)` }).from(publications).where(where);
      return { items, total: count[0].count };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(publications).where(eq(publications.id, input.id)).limit(1);
      return rows[0] || null;
    }),

  search: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(publications)
        .where(like(publications.title, `%${input.query}%`))
        .limit(20);
    }),

  getTrending: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(publications)
      .orderBy(desc(publications.citations))
      .limit(10);
  }),
});
