import fs from "node:fs";
import path from "node:path";
import { db } from "../server/db";
import {
  users,
  members,
  projects,
  articles,
  messages,
  services,
  media,
  settings,
} from "../shared/schema";

type AnyRecord = Record<string, unknown>;

function usage() {
  console.log("Usage:");
  console.log("  npm run db:import -- <path-to-export.json> [--append]");
  console.log("");
  console.log("Default behavior clears existing SQLite data before import.");
  console.log("Use --append to keep existing rows and add incoming rows.");
}

function asRecord(value: unknown): AnyRecord {
  return value && typeof value === "object" ? (value as AnyRecord) : {};
}

function getValue(record: AnyRecord, ...keys: string[]): unknown {
  for (const key of keys) {
    if (record[key] !== undefined) return record[key];
  }
  return undefined;
}

function toOptionalNumber(value: unknown): number | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function toNumberWithDefault(value: unknown, fallback: number): number {
  const n = toOptionalNumber(value);
  return n ?? fallback;
}

function toBooleanWithDefault(value: unknown, fallback: boolean): boolean {
  if (value === null || value === undefined || value === "") return fallback;
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  if (typeof value === "string") {
    const v = value.trim().toLowerCase();
    if (["true", "1", "yes", "y", "on", "t"].includes(v)) return true;
    if (["false", "0", "no", "n", "off", "f"].includes(v)) return false;
  }
  return fallback;
}

function toDateOrUndefined(value: unknown): Date | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  const d = new Date(value as string | number | Date);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function parsePostgresArray(textValue: string): string[] {
  const source = textValue.trim();
  if (!(source.startsWith("{") && source.endsWith("}"))) return [];

  const inner = source.slice(1, -1);
  if (!inner) return [];

  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  let escaped = false;

  for (const char of inner) {
    if (escaped) {
      current += char;
      escaped = false;
      continue;
    }
    if (char === "\\") {
      escaped = true;
      continue;
    }
    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  result.push(current);

  return result.map((x) => x.trim()).filter((x) => x.length > 0);
}

function toOptionalStringArray(value: unknown): string[] | null {
  if (value === null || value === undefined) return null;
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];

    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      return parsePostgresArray(trimmed);
    }
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed.map(String) : [];
      } catch {
        return [];
      }
    }
    return trimmed
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);
  }
  return null;
}

function toOptionalObject(value: unknown): Record<string, string> | null {
  if (value === null || value === undefined) return null;
  if (typeof value === "object" && !Array.isArray(value)) {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== null && v !== undefined) out[k] = String(v);
    }
    return out;
  }
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return toOptionalObject(parsed);
    } catch {
      return null;
    }
  }
  return null;
}

function extractRows(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") {
    const maybeRows = (value as AnyRecord).rows;
    if (Array.isArray(maybeRows)) return maybeRows;
  }
  return [];
}

function toTableMap(payload: unknown): Record<string, unknown[]> {
  const tableMap: Record<string, unknown[]> = {};

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const rec = asRecord(item);
      const tableName = String(getValue(rec, "table", "name") ?? "").trim();
      if (!tableName) continue;
      tableMap[tableName.split(".").pop() || tableName] = extractRows(getValue(rec, "rows", "data"));
    }
    return tableMap;
  }

  const root = asRecord(payload);
  const source = root.tables && typeof root.tables === "object" ? asRecord(root.tables) : root;

  for (const [key, value] of Object.entries(source)) {
    const normalized = key.split(".").pop() || key;
    tableMap[normalized] = extractRows(value);
  }

  return tableMap;
}

function normalizeUsers(rows: unknown[]) {
  return rows.map((row) => {
    const r = asRecord(row);
    return {
      id: toOptionalNumber(getValue(r, "id")),
      username: String(getValue(r, "username") ?? ""),
      password: String(getValue(r, "password") ?? ""),
      role: String(getValue(r, "role") ?? "admin"),
      createdAt: toDateOrUndefined(getValue(r, "created_at", "createdAt")) ?? new Date(),
    };
  }).filter((row) => row.username && row.password);
}

function normalizeMembers(rows: unknown[]) {
  return rows.map((row) => {
    const r = asRecord(row);
    return {
      id: toOptionalNumber(getValue(r, "id")),
      name: String(getValue(r, "name") ?? ""),
      role: String(getValue(r, "role") ?? ""),
      bio: (getValue(r, "bio") as string | null | undefined) ?? null,
      avatarUrl: (getValue(r, "avatar_url", "avatarUrl") as string | null | undefined) ?? null,
      specialties: toOptionalStringArray(getValue(r, "specialties")),
      socialLinks: toOptionalObject(getValue(r, "social_links", "socialLinks")),
      isVisible: toBooleanWithDefault(getValue(r, "is_visible", "isVisible"), true),
      order: toNumberWithDefault(getValue(r, "order"), 0),
    };
  }).filter((row) => row.name && row.role);
}

function normalizeProjects(rows: unknown[]) {
  return rows.map((row) => {
    const r = asRecord(row);
    return {
      id: toOptionalNumber(getValue(r, "id")),
      slug: String(getValue(r, "slug") ?? ""),
      title: String(getValue(r, "title") ?? ""),
      description: String(getValue(r, "description") ?? ""),
      content: (getValue(r, "content") as string | null | undefined) ?? null,
      thumbnailUrl: (getValue(r, "thumbnail_url", "thumbnailUrl") as string | null | undefined) ?? null,
      galleryUrls: toOptionalStringArray(getValue(r, "gallery_urls", "galleryUrls")),
      technologies: toOptionalStringArray(getValue(r, "technologies")),
      demoUrl: (getValue(r, "demo_url", "demoUrl") as string | null | undefined) ?? null,
      repoUrl: (getValue(r, "repo_url", "repoUrl") as string | null | undefined) ?? null,
      status: String(getValue(r, "status") ?? "completed"),
      featured: toBooleanWithDefault(getValue(r, "featured"), false),
      createdAt: toDateOrUndefined(getValue(r, "created_at", "createdAt")) ?? new Date(),
    };
  }).filter((row) => row.slug && row.title && row.description);
}

function normalizeArticles(rows: unknown[]) {
  return rows.map((row) => {
    const r = asRecord(row);
    return {
      id: toOptionalNumber(getValue(r, "id")),
      slug: String(getValue(r, "slug") ?? ""),
      title: String(getValue(r, "title") ?? ""),
      excerpt: (getValue(r, "excerpt") as string | null | undefined) ?? null,
      content: String(getValue(r, "content") ?? ""),
      coverImageUrl: (getValue(r, "cover_image_url", "coverImageUrl") as string | null | undefined) ?? null,
      authorId: toOptionalNumber(getValue(r, "author_id", "authorId")),
      tags: toOptionalStringArray(getValue(r, "tags")),
      published: toBooleanWithDefault(getValue(r, "published"), false),
      publishedAt: toDateOrUndefined(getValue(r, "published_at", "publishedAt")),
      viewCount: toNumberWithDefault(getValue(r, "view_count", "viewCount"), 0),
      readingTime: toOptionalNumber(getValue(r, "reading_time", "readingTime")),
      createdAt: toDateOrUndefined(getValue(r, "created_at", "createdAt")) ?? new Date(),
    };
  }).filter((row) => row.slug && row.title && row.content);
}

function normalizeMessages(rows: unknown[]) {
  return rows.map((row) => {
    const r = asRecord(row);
    return {
      id: toOptionalNumber(getValue(r, "id")),
      name: String(getValue(r, "name") ?? ""),
      email: String(getValue(r, "email") ?? ""),
      subject: (getValue(r, "subject") as string | null | undefined) ?? null,
      message: String(getValue(r, "message") ?? ""),
      isRead: toBooleanWithDefault(getValue(r, "is_read", "isRead"), false),
      createdAt: toDateOrUndefined(getValue(r, "created_at", "createdAt")) ?? new Date(),
    };
  }).filter((row) => row.name && row.email && row.message);
}

function normalizeServices(rows: unknown[]) {
  return rows.map((row) => {
    const r = asRecord(row);
    return {
      id: toOptionalNumber(getValue(r, "id")),
      title: String(getValue(r, "title") ?? ""),
      description: String(getValue(r, "description") ?? ""),
      icon: (getValue(r, "icon") as string | null | undefined) ?? null,
      order: toNumberWithDefault(getValue(r, "order"), 0),
    };
  }).filter((row) => row.title && row.description);
}

function normalizeMedia(rows: unknown[]) {
  return rows.map((row) => {
    const r = asRecord(row);
    return {
      id: toOptionalNumber(getValue(r, "id")),
      filename: String(getValue(r, "filename") ?? ""),
      url: String(getValue(r, "url") ?? ""),
      type: String(getValue(r, "type") ?? "image"),
      size: toOptionalNumber(getValue(r, "size")),
      createdAt: toDateOrUndefined(getValue(r, "created_at", "createdAt")) ?? new Date(),
    };
  }).filter((row) => row.filename && row.url && row.type);
}

function normalizeSettings(rows: unknown[]) {
  const first = rows.length > 0 ? asRecord(rows[0]) : {};
  if (!Object.keys(first).length) return null;

  return {
    id: toOptionalNumber(getValue(first, "id")),
    organizationName: String(getValue(first, "organization_name", "organizationName") ?? "Digital Services"),
    description: (getValue(first, "description") as string | null | undefined) ?? null,
    logoUrl: (getValue(first, "logo_url", "logoUrl") as string | null | undefined) ?? null,
    contactEmail: (getValue(first, "contact_email", "contactEmail") as string | null | undefined) ?? null,
    contactPhone: (getValue(first, "contact_phone", "contactPhone") as string | null | undefined) ?? null,
    address: (getValue(first, "address") as string | null | undefined) ?? null,
    whatsapp: (getValue(first, "whatsapp") as string | null | undefined) ?? null,
    telegram: (getValue(first, "telegram") as string | null | undefined) ?? null,
    linkedin: (getValue(first, "linkedin") as string | null | undefined) ?? null,
    github: (getValue(first, "github") as string | null | undefined) ?? null,
    seoTitle: (getValue(first, "seo_title", "seoTitle") as string | null | undefined) ?? null,
    seoDescription: (getValue(first, "seo_description", "seoDescription") as string | null | undefined) ?? null,
    themeColor: String(getValue(first, "theme_color", "themeColor") ?? "#0056b3"),
    createdAt: toDateOrUndefined(getValue(first, "created_at", "createdAt")) ?? new Date(),
    updatedAt: toDateOrUndefined(getValue(first, "updated_at", "updatedAt")) ?? new Date(),
  };
}

async function clearAllTables() {
  // delete dependents first, then parents
  await db.delete(articles);
  await db.delete(projects);
  await db.delete(messages);
  await db.delete(media);
  await db.delete(services);
  await db.delete(settings);
  await db.delete(members);
  await db.delete(users);
}

async function run() {
  const args = process.argv.slice(2);
  const append = args.includes("--append");
  const fileArg = args.find((arg) => !arg.startsWith("--"));

  if (!fileArg) {
    usage();
    process.exit(1);
  }

  const exportFile = path.resolve(process.cwd(), fileArg);
  if (!fs.existsSync(exportFile)) {
    console.error(`Export file not found: ${exportFile}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(exportFile, "utf-8");
  const parsed = JSON.parse(raw);
  const tableMap = toTableMap(parsed);

  const usersRows = normalizeUsers(tableMap.users || []);
  const membersRows = normalizeMembers(tableMap.members || []);
  const projectsRows = normalizeProjects(tableMap.projects || []);
  const articlesRows = normalizeArticles(tableMap.articles || []);
  const messagesRows = normalizeMessages(tableMap.messages || []);
  const servicesRows = normalizeServices(tableMap.services || []);
  const mediaRows = normalizeMedia(tableMap.media || []);
  const settingsRow = normalizeSettings(tableMap.settings || []);

  if (!append) {
    console.log("Clearing existing SQLite data...");
    await clearAllTables();
  }

  if (usersRows.length) {
    await db.insert(users).values(usersRows as any);
    console.log(`Imported users: ${usersRows.length}`);
  }
  if (membersRows.length) {
    await db.insert(members).values(membersRows as any);
    console.log(`Imported members: ${membersRows.length}`);
  }
  if (projectsRows.length) {
    await db.insert(projects).values(projectsRows as any);
    console.log(`Imported projects: ${projectsRows.length}`);
  }
  if (articlesRows.length) {
    await db.insert(articles).values(articlesRows as any);
    console.log(`Imported articles: ${articlesRows.length}`);
  }
  if (messagesRows.length) {
    await db.insert(messages).values(messagesRows as any);
    console.log(`Imported messages: ${messagesRows.length}`);
  }
  if (servicesRows.length) {
    await db.insert(services).values(servicesRows as any);
    console.log(`Imported services: ${servicesRows.length}`);
  }
  if (mediaRows.length) {
    await db.insert(media).values(mediaRows as any);
    console.log(`Imported media: ${mediaRows.length}`);
  }
  if (settingsRow) {
    if (!append) {
      await db.delete(settings);
    }
    await db.insert(settings).values(settingsRow as any);
    console.log("Imported settings: 1");
  }

  console.log("Import completed.");
}

run().catch((error) => {
  console.error("Import failed:");
  console.error(error);
  process.exit(1);
});
