
import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

// Admin User
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("admin").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Members
export const members = pgTable("members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(), 
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  specialties: text("specialties").array(),
  socialLinks: jsonb("social_links"),
  isVisible: boolean("is_visible").default(true),
  order: integer("order").default(0),
});

// Projects
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content"),
  thumbnailUrl: text("thumbnail_url"),
  galleryUrls: text("gallery_urls").array(),
  technologies: text("technologies").array(),
  demoUrl: text("demo_url"),
  repoUrl: text("repo_url"),
  status: text("status").default("completed"),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Articles/Blog
export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  coverImageUrl: text("cover_image_url"),
  authorId: integer("author_id").references(() => members.id),
  tags: text("tags").array(),
  published: boolean("published").default(false),
  publishedAt: timestamp("published_at"),
  viewCount: integer("view_count").default(0),
  readingTime: integer("reading_time"), // in minutes
  createdAt: timestamp("created_at").defaultNow(),
});

// Messages (Contact Form)
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Services
export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon"),
  order: integer("order").default(0),
});

// Media Manager
export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull(),
  url: text("url").notNull(),
  type: text("type").notNull(), // image, video, document
  size: integer("size"),
  createdAt: timestamp("created_at").defaultNow(),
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
