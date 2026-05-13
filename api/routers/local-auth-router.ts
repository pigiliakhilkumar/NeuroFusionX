import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { localUsers } from "@db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

export const localAuthRouter = createRouter({
  register: publicQuery
    .input(z.object({
      username: z.string().min(3).max(50),
      password: z.string().min(6).max(100),
      displayName: z.string().optional(),
      email: z.string().email().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const existing = await db.select().from(localUsers)
        .where(eq(localUsers.username, input.username))
        .limit(1);

      if (existing[0]) {
        throw new Error("Username already taken");
      }

      const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);
      const result = await db.insert(localUsers).values({
        username: input.username,
        passwordHash,
        displayName: input.displayName || input.username,
        email: input.email,
      }).returning();

      const user = result[0];
      return {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        name: user.displayName || user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      };
    }),

  login: publicQuery
    .input(z.object({
      username: z.string(),
      password: z.string(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(localUsers)
        .where(eq(localUsers.username, input.username))
        .limit(1);

      const user = rows[0];
      if (!user) {
        throw new Error("Invalid username or password");
      }

      const valid = await bcrypt.compare(input.password, user.passwordHash);
      if (!valid) {
        throw new Error("Invalid username or password");
      }

      return {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        name: user.displayName || user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      };
    }),

  me: publicQuery
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db.select().from(localUsers)
        .where(eq(localUsers.id, input.userId))
        .limit(1);

      const user = rows[0];
      if (!user) return null;

      return {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        name: user.displayName || user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      };
    }),
});
