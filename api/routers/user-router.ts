import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { userProfiles } from "@db/schema";
import { eq } from "drizzle-orm";

export const userRouter = createRouter({
  getProfile: publicQuery
    .input(z.object({ userId: z.number(), userType: z.enum(["oauth", "local"]) }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(userProfiles)
        .where(eq(userProfiles.userId, input.userId))
        .limit(1);
      return rows[0] || null;
    }),

  updateProfile: publicQuery
    .input(z.object({
      userId: z.number(),
      userType: z.enum(["oauth", "local"]),
      institution: z.string().optional(),
      title: z.string().optional(),
      bio: z.string().optional(),
      researchInterests: z.array(z.string()).optional(),
      orcid: z.string().optional(),
      website: z.string().optional(),
      location: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const existing = await db.select().from(userProfiles)
        .where(eq(userProfiles.userId, input.userId))
        .limit(1);

      const data = {
        institution: input.institution,
        title: input.title,
        bio: input.bio,
        researchInterests: input.researchInterests,
        orcid: input.orcid,
        website: input.website,
        location: input.location,
      };

      if (existing[0]) {
        await db.update(userProfiles).set(data).where(eq(userProfiles.id, existing[0].id));
        return { ...existing[0], ...data };
      } else {
        const result = await db.insert(userProfiles).values({
          userId: input.userId,
          userType: input.userType,
          ...data,
        }).returning();
        return result[0];
      }
    }),
});
