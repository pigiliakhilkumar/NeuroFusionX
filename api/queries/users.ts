import { eq } from "drizzle-orm";
import { db } from "./connection";
import { users } from "@db/schema";

export async function createUser(data: { unionId: string; name?: string; email?: string; avatar?: string; lastSignInAt?: Date }) {
  const existing = await db.select().from(users).where(eq(users.unionId, data.unionId)).limit(1);
  if (existing[0]) {
    // Update lastSignInAt for existing user
    if (data.lastSignInAt) {
      await db.update(users).set({ lastSignInAt: data.lastSignInAt }).where(eq(users.id, existing[0].id));
    }
    return existing[0];
  }
  
  const result = await db.insert(users).values({
    unionId: data.unionId,
    name: data.name,
    email: data.email,
    avatar: data.avatar,
    role: "user",
    lastSignInAt: data.lastSignInAt || new Date(),
  }).returning();
  return result[0];
}

export async function findUserByUnionId(unionId: string) {
  const result = await db.select().from(users).where(eq(users.unionId, unionId)).limit(1);
  return result[0] || null;
}

export async function findUserById(id: number) {
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result[0] || null;
}

export async function upsertUser(data: { unionId: string; name?: string; email?: string; avatar?: string; lastSignInAt?: Date }) {
  return createUser(data);
}
