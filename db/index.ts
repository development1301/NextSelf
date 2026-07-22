import * as schema from "./schema";

export function getDb() {
  throw new Error(
    "Database is not configured for Vercel yet. You will need to set up Vercel Postgres."
  );
}
