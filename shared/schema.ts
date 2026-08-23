import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

// Admin User
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("admin").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).defaultNow().notNull(),
});

// Members
export const members = sqliteTable("members", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  role: text("role").notNull(),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  specialties: text("specialties", { mode: "json" }).$type<string[] | null>(),
  socialLinks: text("social_links", { mode: "json" }).$type<Record<string, string> | null>(),
  isVisible: integer("is_visible", { mode: "boolean" }).default(true).notNull(),
  order: integer("order").default(0).notNull(),
});

// Projects
export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content"),
  thumbnailUrl: text("thumbnail_url"),
  galleryUrls: text("gallery_urls", { mode: "json" }).$type<string[] | null>(),
  technologies: text("technologies", { mode: "json" }).$type<string[] | null>(),
  demoUrl: text("demo_url"),
  repoUrl: text("repo_url"),
  status: text("status").default("completed").notNull(),
  featured: integer("featured", { mode: "boolean" }).default(false).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).defaultNow().notNull(),
});

// Articles/Blog
export const articles = sqliteTable("articles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  coverImageUrl: text("cover_image_url"),
  authorId: integer("author_id").references(() => members.id),
  tags: text("tags", { mode: "json" }).$type<string[] | null>(),
  published: integer("published", { mode: "boolean" }).default(false).notNull(),
  publishedAt: integer("published_at", { mode: "timestamp_ms" }),
  viewCount: integer("view_count").default(0).notNull(),
  readingTime: integer("reading_time"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).defaultNow().notNull(),
});

// Messages (Contact Form)
export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  isRead: integer("is_read", { mode: "boolean" }).default(false).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).defaultNow().notNull(),
});

// Services
export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon"),
  order: integer("order").default(0).notNull(),
});

// Media Manager
export const media = sqliteTable("media", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  filename: text("filename").notNull(),
  url: text("url").notNull(),
  type: text("type").notNull(), // image, video, document
  size: integer("size"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).defaultNow().notNull(),
});

// Site settings
export const settings = sqliteTable("settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  organizationName: text("organization_name").default("Digital Services").notNull(),
  description: text("description"),
  logoUrl: text("logo_url"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  address: text("address"),
  whatsapp: text("whatsapp"),
  telegram: text("telegram"),
  linkedin: text("linkedin"),
  github: text("github"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  themeColor: text("theme_color").default("#0056b3").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).defaultNow().notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).defaultNow().notNull(),
});

// === RELATIONS ===
export const articlesRelations = relations(articles, ({ one }) => ({
  author: one(members, {
    fields: [articles.authorId],
    references: [members.id],
  }),
}));

// === SCHEMAS ===
export const insertUserSchema = createInsertSchema(users);
export const insertMemberSchema = createInsertSchema(members);
export const insertProjectSchema = createInsertSchema(projects);
export const insertArticleSchema = createInsertSchema(articles);
export const insertMessageSchema = createInsertSchema(messages);
export const insertServiceSchema = createInsertSchema(services);
export const insertMediaSchema = createInsertSchema(media);
export const insertSettingSchema = createInsertSchema(settings);

// === EXPLICIT TYPES ===
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Member = typeof members.$inferSelect;
export type InsertMember = z.infer<typeof insertMemberSchema>;

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type Article = typeof articles.$inferSelect;
export type InsertArticle = z.infer<typeof insertArticleSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;

export type Media = typeof media.$inferSelect;
export type InsertMedia = z.infer<typeof insertMediaSchema>;

export type Setting = typeof settings.$inferSelect;
export type InsertSetting = z.infer<typeof insertSettingSchema>;
