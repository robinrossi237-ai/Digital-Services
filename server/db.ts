import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "@shared/schema";

const databaseUrl = process.env.DATABASE_URL || "file:./sqlite.db";

const client = createClient({
  url: databaseUrl,
});

export const db = drizzle(client, { schema });
