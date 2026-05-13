import { createRouter, adminQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { users, localUsers, diseases, genes, drugs, publications, datasets, activityLog } from "@db/schema";
import { sql, desc } from "drizzle-orm";

export const adminRouter = createRouter({
  getStats: adminQuery.query(async () => {
    const db = getDb();
    const [userCount, localUserCount, diseaseCount, geneCount, drugCount, pubCount, datasetCount] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(users),
      db.select({ count: sql<number>`count(*)` }).from(localUsers),
      db.select({ count: sql<number>`count(*)` }).from(diseases),
      db.select({ count: sql<number>`count(*)` }).from(genes),
      db.select({ count: sql<number>`count(*)` }).from(drugs),
      db.select({ count: sql<number>`count(*)` }).from(publications),
      db.select({ count: sql<number>`count(*)` }).from(datasets),
    ]);

    return {
      users: { oauth: userCount[0].count, local: localUserCount[0].count },
      entities: {
        diseases: diseaseCount[0].count,
        genes: geneCount[0].count,
        drugs: drugCount[0].count,
        publications: pubCount[0].count,
        datasets: datasetCount[0].count,
      },
    };
  }),

  getUsers: adminQuery.query(async () => {
    const db = getDb();
    const oauthUsers = await db.select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      type: sql<string>`'oauth'`,
      createdAt: users.createdAt,
    }).from(users);

    const local = await db.select({
      id: localUsers.id,
      name: localUsers.displayName,
      email: localUsers.email,
      role: localUsers.role,
      type: sql<string>`'local'`,
      createdAt: localUsers.createdAt,
    }).from(localUsers);

    return [...oauthUsers, ...local];
  }),

  getActivity: adminQuery.query(async () => {
    const db = getDb();
    return db.select().from(activityLog).orderBy(desc(activityLog.createdAt)).limit(100);
  }),
});
