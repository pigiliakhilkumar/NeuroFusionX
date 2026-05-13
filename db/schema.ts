import {
  sqliteTable,
  text,
  integer,
  real,
} from "drizzle-orm/sqlite-core";

// ─── Users (OAuth via Kimi) ───
export const users = sqliteTable("users", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  unionId: text("unionId").notNull().unique(),
  name: text("name"),
  email: text("email"),
  avatar: text("avatar"),
  role: text("role", { enum: ["user", "admin"] }).default("user").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
  lastSignInAt: integer("lastSignInAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Local Users (Username/Password Auth) ───
export const localUsers = sqliteTable("local_users", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  displayName: text("displayName"),
  email: text("email").unique(),
  passwordHash: text("passwordHash").notNull(),
  role: text("role", { enum: ["user", "admin"] }).default("user").notNull(),
  avatar: text("avatar"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Diseases ───
export const diseases = sqliteTable("diseases", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(),
  description: text("description"),
  molecularMechanisms: text("molecular_mechanisms"),
  symptoms: text("symptoms", { mode: "json" }),
  associatedGenes: text("associated_genes", { mode: "json" }),
  biomarkers: text("biomarkers", { mode: "json" }),
  drugs: text("drugs", { mode: "json" }),
  prevalence: text("prevalence"),
  researchTrend: text("research_trend", { enum: ["rising", "stable", "declining"] }).default("stable"),
  imageUrl: text("image_url"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Genes ───
export const genes = sqliteTable("genes", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  symbol: text("symbol").notNull().unique(),
  name: text("name").notNull(),
  chromosome: text("chromosome"),
  startPosition: integer("start_position", { mode: "number" }),
  endPosition: integer("end_position", { mode: "number" }),
  strand: text("strand", { enum: ["+", "-"] }),
  description: text("description"),
  function: text("function"),
  associatedDiseases: text("associated_diseases", { mode: "json" }),
  expressionRegions: text("expression_regions", { mode: "json" }),
  pathways: text("pathways", { mode: "json" }),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Drugs ───
export const drugs = sqliteTable("drugs", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  drugBankId: text("drugBankId").unique(),
  chemblId: text("chemblId").unique(),
  description: text("description"),
  mechanism: text("mechanism"),
  targets: text("targets", { mode: "json" }),
  indications: text("indications", { mode: "json" }),
  phase: text("phase"),
  admet: text("admet", { mode: "json" }),
  molecularFormula: text("molecular_formula"),
  molecularWeight: real("molecular_weight"),
  structure: text("structure"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Pathways ───
export const pathways = sqliteTable("pathways", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  keggId: text("keggId").unique(),
  reactomeId: text("reactomeId").unique(),
  description: text("description"),
  genesInvolved: text("genes_involved", { mode: "json" }),
  diseases: text("diseases", { mode: "json" }),
  category: text("category"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Biomarkers ───
export const biomarkers = sqliteTable("biomarkers", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  type: text("type", { enum: ["protein", "gene", "metabolite", "imaging", "composite"] }).notNull(),
  associatedDisease: text("associated_disease"),
  sensitivity: real("sensitivity"),
  specificity: real("specificity"),
  auc: real("auc"),
  sampleType: text("sample_type"),
  clinicalUtility: text("clinical_utility"),
  references: text("references", { mode: "json" }),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Brain Regions ───
export const brainRegions = sqliteTable("brain_regions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  parentRegion: text("parent_region"),
  description: text("description"),
  functions: text("functions", { mode: "json" }),
  associatedDiseases: text("associated_diseases", { mode: "json" }),
  volume: real("volume"),
  coordinates: text("coordinates", { mode: "json" }),
  allenAtlasId: text("allen_atlas_id"),
  hemisphere: text("hemisphere", { enum: ["left", "right", "bilateral"] }),
  lobe: text("lobe"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Publications ───
export const publications = sqliteTable("publications", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  authors: text("authors", { mode: "json" }),
  journal: text("journal"),
  year: integer("year", { mode: "number" }),
  doi: text("doi").unique(),
  pmid: text("pmid").unique(),
  abstract: text("abstract"),
  keywords: text("keywords", { mode: "json" }),
  citations: integer("citations", { mode: "number" }).default(0),
  url: text("url"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Datasets ───
export const datasets = sqliteTable("datasets", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
  accession: text("accession").unique(),
  database: text("database"),
  dataType: text("data_type", { enum: ["rnaseq", "wgs", "proteomics", "imaging", "clinical", "multiomics"] }),
  organism: text("organism"),
  samples: integer("samples", { mode: "number" }),
  size: text("size"),
  downloadUrl: text("download_url"),
  metadata: text("metadata", { mode: "json" }),
  quality: text("quality", { enum: ["high", "medium", "low"] }).default("high"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Knowledge Graph ───
export const knowledgeGraph = sqliteTable("knowledge_graph", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  sourceId: integer("source_id", { mode: "number" }).notNull(),
  sourceType: text("source_type", { enum: ["gene", "disease", "drug", "protein", "pathway", "brain_region"] }).notNull(),
  targetId: integer("target_id", { mode: "number" }).notNull(),
  targetType: text("target_type", { enum: ["gene", "disease", "drug", "protein", "pathway", "brain_region"] }).notNull(),
  relationType: text("relation_type").notNull(),
  strength: real("strength"),
  evidence: text("evidence", { mode: "json" }),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Chat Sessions ───
export const chatSessions = sqliteTable("chat_sessions", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  userId: integer("user_id", { mode: "number" }).notNull(),
  userType: text("user_type", { enum: ["oauth", "local"] }).notNull(),
  title: text("title"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Chat Messages ───
export const chatMessages = sqliteTable("chat_messages", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  sessionId: integer("session_id", { mode: "number" }).notNull(),
  role: text("role", { enum: ["user", "assistant"] }).notNull(),
  content: text("content").notNull(),
  references: text("references", { mode: "json" }),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── User Profiles ───
export const userProfiles = sqliteTable("user_profiles", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  userId: integer("user_id", { mode: "number" }).notNull(),
  userType: text("user_type", { enum: ["oauth", "local"] }).notNull(),
  institution: text("institution"),
  title: text("title"),
  bio: text("bio"),
  researchInterests: text("research_interests", { mode: "json" }),
  publications: text("publications", { mode: "json" }),
  orcid: text("orcid"),
  website: text("website"),
  location: text("location"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Activity Log ───
export const activityLog = sqliteTable("activity_log", {
  id: integer("id", { mode: "number" }).primaryKey({ autoIncrement: true }),
  userId: integer("user_id", { mode: "number" }).notNull(),
  userType: text("user_type", { enum: ["oauth", "local"] }).notNull(),
  action: text("action").notNull(),
  entityType: text("entity_type"),
  entityId: integer("entity_id", { mode: "number" }),
  metadata: text("metadata", { mode: "json" }),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ─── Types ───
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type LocalUser = typeof localUsers.$inferSelect;
export type InsertLocalUser = typeof localUsers.$inferInsert;
export type Disease = typeof diseases.$inferSelect;
export type Gene = typeof genes.$inferSelect;
export type Drug = typeof drugs.$inferSelect;
export type Pathway = typeof pathways.$inferSelect;
export type Biomarker = typeof biomarkers.$inferSelect;
export type BrainRegion = typeof brainRegions.$inferSelect;
export type Publication = typeof publications.$inferSelect;
export type Dataset = typeof datasets.$inferSelect;
export type KnowledgeGraphEdge = typeof knowledgeGraph.$inferSelect;
export type ChatSession = typeof chatSessions.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type UserProfile = typeof userProfiles.$inferSelect;
export type ActivityLogEntry = typeof activityLog.$inferSelect;
