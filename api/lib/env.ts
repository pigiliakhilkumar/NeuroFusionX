import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === "production") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

function optional(name: string, defaultValue: string = ""): string {
  return process.env[name] ?? defaultValue;
}

export const env = {
  appId: required("APP_ID"),
  appSecret: required("APP_SECRET"),
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: required("DATABASE_URL"),
  kimiAuthUrl: optional("VITE_KIMI_AUTH_URL", "http://localhost:3000"),
  kimiOpenUrl: optional("VITE_KIMI_AUTH_URL", "http://localhost:3000"),
  ownerUnionId: optional("OWNER_UNION_ID", ""),
};
