import { authRouter } from "./auth-router";
import { localAuthRouter } from "./routers/local-auth-router";
import { diseaseRouter } from "./routers/disease-router";
import { geneRouter } from "./routers/gene-router";
import { drugRouter } from "./routers/drug-router";
import { pathwayRouter } from "./routers/pathway-router";
import { biomarkerRouter } from "./routers/biomarker-router";
import { brainRegionRouter } from "./routers/brain-region-router";
import { publicationRouter } from "./routers/publication-router";
import { datasetRouter } from "./routers/dataset-router";
import { searchRouter } from "./routers/search-router";
import { chatRouter } from "./routers/chat-router";
import { knowledgeGraphRouter } from "./routers/knowledge-graph-router";
import { userRouter } from "./routers/user-router";
import { adminRouter } from "./routers/admin-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  localAuth: localAuthRouter,
  disease: diseaseRouter,
  gene: geneRouter,
  drug: drugRouter,
  pathway: pathwayRouter,
  biomarker: biomarkerRouter,
  brainRegion: brainRegionRouter,
  publication: publicationRouter,
  dataset: datasetRouter,
  search: searchRouter,
  chat: chatRouter,
  knowledgeGraph: knowledgeGraphRouter,
  user: userRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
