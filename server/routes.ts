import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";
import MemoryStore from "memorystore";

declare module "express-session" {
  interface SessionData {
    userId?: number;
  }
}

const SessionStore = MemoryStore(session);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.use(session({
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    store: new SessionStore({
      checkPeriod: 86400000 
    }),
    cookie: { 
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000
    }
  }));

  const requireAuth = (req: any, res: any, next: any) => {
    if (req.session.userId) {
      next();
    } else {
      res.status(401).json({ message: "Unauthorized" });
    }
  };

  app.post(api.auth.login.path, async (req, res) => {
    try {
      const { username, password } = api.auth.login.input.parse(req.body);
      const user = await storage.getUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      req.session.userId = user.id;
      res.json({ message: "Login successful", user });
    } catch (err) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.post(api.auth.logout.path, (req, res) => {
    req.session.destroy(() => {
      res.json({ message: "Logged out" });
    });
  });

  app.get(api.auth.me.path, async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    res.json({ id: req.session.userId, username: "admin", role: "admin" }); 
  });

  app.get(api.members.list.path, async (_req, res) => {
    const members = await storage.getMembers();
    res.json(members);
  });

  app.post(api.members.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.members.create.input.parse(req.body);
      const member = await storage.createMember(input);
      res.status(201).json(member);
    } catch (err) {
      if (err instanceof z.ZodError) res.status(400).json(err);
      else res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.members.update.path, requireAuth, async (req, res) => {
    try {
      const input = api.members.update.input.parse(req.body);
      const member = await storage.updateMember(Number(req.params.id), input);
      res.json(member);
    } catch (err) {
       res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.members.delete.path, requireAuth, async (req, res) => {
    await storage.deleteMember(Number(req.params.id));
    res.status(204).send();
  });

  app.get(api.projects.list.path, async (_req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProjectBySlug(req.params.slug);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  });

  app.post(api.projects.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.projects.create.input.parse(req.body);
      const project = await storage.createProject(input);
      res.status(201).json(project);
    } catch (err) {
      if (err instanceof z.ZodError) res.status(400).json(err);
      else res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.projects.update.path, requireAuth, async (req, res) => {
     try {
      const input = api.projects.update.input.parse(req.body);
      const project = await storage.updateProject(Number(req.params.id), input);
      res.json(project);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.projects.delete.path, requireAuth, async (req, res) => {
    await storage.deleteProject(Number(req.params.id));
    res.status(204).send();
  });

  app.get(api.articles.list.path, async (_req, res) => {
    const articles = await storage.getArticles();
    res.json(articles);
  });

  app.get(api.articles.get.path, async (req, res) => {
    const article = await storage.getArticleBySlug(req.params.slug);
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.json(article);
  });

  app.post(api.articles.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.articles.create.input.parse(req.body);
      const article = await storage.createArticle(input);
      res.status(201).json(article);
    } catch (err) {
      if (err instanceof z.ZodError) res.status(400).json(err);
      else res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.articles.update.path, requireAuth, async (req, res) => {
    try {
      const input = api.articles.update.input.parse(req.body);
      const article = await storage.updateArticle(Number(req.params.id), input);
      res.json(article);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.articles.delete.path, requireAuth, async (req, res) => {
    await storage.deleteArticle(Number(req.params.id));
    res.status(204).send();
  });

  app.get(api.messages.list.path, requireAuth, async (_req, res) => {
    const messages = await storage.getMessages();
    res.json(messages);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) res.status(400).json(err);
      else res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch(api.messages.markRead.path, requireAuth, async (req, res) => {
    const message = await storage.markMessageRead(Number(req.params.id));
    res.json(message);
  });
  
  app.get(api.media.list.path, requireAuth, async (_req, res) => {
    const media = await storage.getMedia();
    res.json(media);
  });

  app.post(api.media.upload.path, requireAuth, async (req, res) => {
    try {
      const input = api.media.upload.input.parse(req.body);
      const media = await storage.createMedia(input);
      res.status(201).json(media);
    } catch (err) {
      res.status(400).json({ message: "Upload failed" });
    }
  });

  app.delete(api.media.delete.path, requireAuth, async (req, res) => {
    await storage.deleteMedia(Number(req.params.id));
    res.status(204).send();
  });
  
  app.get(api.services.list.path, async (_req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.post(api.services.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.services.create.input.parse(req.body);
      const service = await storage.createService(input);
      res.status(201).json(service);
    } catch (err) {
      if (err instanceof z.ZodError) res.status(400).json(err);
      else res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.services.delete.path, requireAuth, async (req, res) => {
    await storage.deleteService(Number(req.params.id));
    res.status(204).send();
  });

  app.put(api.services.update.path, requireAuth, async (req, res) => {
    try {
      const input = api.services.update.input.parse(req.body);
      const service = await storage.updateService(Number(req.params.id), input);
      res.json(service);
    } catch (err) {
      if (err instanceof z.ZodError) res.status(400).json(err);
      else res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.settings.get.path, async (_req, res) => {
    const siteSettings = await storage.getSettings();
    res.json(siteSettings ?? null);
  });

  app.put(api.settings.update.path, requireAuth, async (req, res) => {
    try {
      const input = api.settings.update.input.parse(req.body);
      const siteSettings = await storage.upsertSettings(input);
      res.json(siteSettings);
    } catch (err) {
      if (err instanceof z.ZodError) res.status(400).json(err);
      else res.status(500).json({ message: "Internal server error" });
    }
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const admin = await storage.getUserByUsername("admin");
  if (!admin) {
    await storage.createUser({
      username: "admin",
      password: "admin123",
      role: "admin"
    });
  }

  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({ title: "Développement Web", description: "Sites vitrines, e-commerce, et applications web sur mesure.", icon: "Globe", order: 1 });
    await storage.createService({ title: "Applications Mobiles", description: "Solutions iOS et Android performantes et intuitives.", icon: "Smartphone", order: 2 });
    await storage.createService({ title: "API & Backend", description: "Architectures robustes et évolutives pour vos données.", icon: "Server", order: 3 });
    await storage.createService({ title: "UI/UX Design", description: "Interfaces modernes centrées sur l'expérience utilisateur.", icon: "Palette", order: 4 });
  }

  const existingArticles = await storage.getArticles();
  if (existingArticles.length === 0) {
    await storage.createArticle({
      slug: "bienvenue-digital-services",
      title: "Bienvenue chez Digital Services",
      excerpt: "Découvrez notre mission et comment nous transformons vos idées en réalités numériques.",
      content: "Contenu détaillé de l'article de bienvenue...",
      tags: ["Tech", "Innovation", "Digital"],
      published: true,
      publishedAt: new Date(),
      readingTime: 3,
      viewCount: 150
    });
    
    await storage.createArticle({
      slug: "tendances-web-2026",
      title: "Les tendances Web en 2026",
      excerpt: "IA générative, interfaces immersives et performance : ce qu'il faut savoir.",
      content: "L'année 2026 marque un tournant...",
      tags: ["Web", "IA", "Design"],
      published: true,
      publishedAt: new Date(),
      readingTime: 5,
      viewCount: 342
    });
  }

  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await storage.createProject({
      slug: "e-commerce-platform",
      title: "Plateforme E-Commerce",
      description: "Une solution complète de vente en ligne avec gestion de stock en temps réel.",
      technologies: ["React", "Node.js", "SQLite"],
      status: "completed",
      featured: true
    });
    await storage.createProject({
      slug: "finance-dashboard",
      title: "Dashboard Financier",
      description: "Outil d'analyse financière pour une startup Fintech.",
      technologies: ["Next.js", "TypeScript", "D3.js"],
      status: "production",
      featured: true
    });
  }

  const existingSettings = await storage.getSettings();
  if (!existingSettings) {
    await storage.upsertSettings({
      organizationName: "Digital Services",
      description: "Collectif de developpeurs full-stack pour projets web et mobile.",
      contactEmail: "contact@digitalservices.com",
      contactPhone: "+33 1 23 45 67 89",
      address: "123 Avenue de l'Innovation, Paris",
      whatsapp: "https://wa.me/33123456789",
      telegram: "https://t.me/digitalservices",
      linkedin: "https://linkedin.com/company/digitalservices",
      github: "https://github.com/digitalservices",
      seoTitle: "Digital Services - Build Better Products",
      seoDescription: "Agence digitale specialisee web, mobile, API et UX.",
      themeColor: "#0056b3",
    });
  }
}

