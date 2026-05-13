import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { biomarkers } from "@db/schema";
import { eq, like, and, sql } from "drizzle-orm";

export const biomarkerRouter = createRouter({
  list: publicQuery
    .input(z.object({
      type: z.string().optional(),
      disease: z.string().optional(),
      limit: z.number().min(1).max(100).default(20),
      offset: z.number().min(0).default(0),
    }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [];
      if (input?.disease) {
        conditions.push(eq(biomarkers.associatedDisease, input.disease));
      }
      if (input?.type) {
        conditions.push(eq(biomarkers.type, input.type as "protein" | "gene" | "metabolite" | "imaging" | "composite"));
      }
      const where = conditions.length > 0 ? and(...conditions) : undefined;
      const items = await db.select().from(biomarkers).where(where).limit(input?.limit || 20).offset(input?.offset || 0);
      const count = await db.select({ count: sql<number>`count(*)` }).from(biomarkers).where(where);
      return { items, total: count[0].count };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(biomarkers).where(eq(biomarkers.id, input.id)).limit(1);
      return rows[0] || null;
    }),

  search: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(biomarkers).where(like(biomarkers.name, `%${input.query}%`)).limit(20);
    }),

  rank: publicQuery
    .input(z.object({ disease: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(biomarkers)
        .where(eq(biomarkers.associatedDisease, input.disease))
        .orderBy(sql`auc DESC`)
        .limit(20);
    }),
});
