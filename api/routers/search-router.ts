import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { diseases, genes, drugs, pathways, biomarkers, brainRegions, publications, datasets } from "@db/schema";
import { like, sql } from "drizzle-orm";

export const searchRouter = createRouter({
  global: publicQuery
    .input(z.object({ query: z.string(), limit: z.number().default(10) }))
    .query(async ({ input }) => {
      const db = getDb();
      const q = input.query;
      const limit = input.limit;

      const [diseaseResults, geneResults, drugResults, pathwayResults, biomarkerResults, regionResults, pubResults, datasetResults] = await Promise.all([
        db.select().from(diseases).where(like(diseases.name, `%${q}%`)).limit(limit),
        db.select().from(genes).where(like(genes.symbol, `%${q}%`)).limit(limit),
        db.select().from(drugs).where(like(drugs.name, `%${q}%`)).limit(limit),
        db.select().from(pathways).where(like(pathways.name, `%${q}%`)).limit(limit),
        db.select().from(biomarkers).where(like(biomarkers.name, `%${q}%`)).limit(limit),
        db.select().from(brainRegions).where(like(brainRegions.name, `%${q}%`)).limit(limit),
        db.select().from(publications).where(like(publications.title, `%${q}%`)).limit(limit),
        db.select().from(datasets).where(like(datasets.title, `%${q}%`)).limit(limit),
      ]);

      return {
        diseases: diseaseResults,
        genes: geneResults,
        drugs: drugResults,
        pathways: pathwayResults,
        biomarkers: biomarkerResults,
        brainRegions: regionResults,
        publications: pubResults,
        datasets: datasetResults,
      };
    }),

  autocomplete: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const q = input.query;
      const [diseaseNames, geneSymbols, drugNames] = await Promise.all([
        db.select({ name: diseases.name, type: sql<string>`'disease'` }).from(diseases).where(like(diseases.name, `%${q}%`)).limit(5),
        db.select({ name: genes.symbol, type: sql<string>`'gene'` }).from(genes).where(like(genes.symbol, `%${q}%`)).limit(5),
        db.select({ name: drugs.name, type: sql<string>`'drug'` }).from(drugs).where(like(drugs.name, `%${q}%`)).limit(5),
      ]);
      return [...diseaseNames, ...geneSymbols, ...drugNames];
    }),
});
