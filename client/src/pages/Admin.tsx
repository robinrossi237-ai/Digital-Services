import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { LogOut, Users, FolderPlus, MessageSquare, Plus, Trash2, Eye, Check, Settings, Briefcase, Pencil, ArrowUp, ArrowDown } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import {
  useArticles,
  useCreateArticle,
  useCreateMember,
  useCreateProject,
  useCreateService,
  useDeleteMedia,
  useDeleteService,
  useMarkMessageRead,
  useMedia,
  useMembers,
  useMessages,
  useProjects,
  useServices,
  useSettings,
  useUpdateService,
  useUpdateSettings,
  useUploadMedia,
} from "@/hooks/use-content";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Admin() {
  const { user, logout, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (authLoading) return <div className="h-screen flex items-center justify-center">Chargement...</div>;

  if (!user) {
    setLocation("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b sticky top-0 z-10 px-6 py-4 flex items-center justify-between shadow-sm">
        <h1 className="font-display font-bold text-xl text-foreground">Dashboard Admin</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">Bonjour, {user.username}</span>
          <Button variant="outline" size="sm" onClick={() => logout()}>
            <LogOut className="h-4 w-4 mr-2" /> Deconnexion
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <Tabs defaultValue="messages" className="space-y-6">
          <TabsList className="bg-white p-1 rounded-xl border shadow-sm">
            <TabsTrigger value="messages" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <MessageSquare className="h-4 w-4 mr-2" /> Messages
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <FolderPlus className="h-4 w-4 mr-2" /> Projets
            </TabsTrigger>
            <TabsTrigger value="articles" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <Plus className="h-4 w-4 mr-2" /> Articles
            </TabsTrigger>
            <TabsTrigger value="members" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <Users className="h-4 w-4 mr-2" /> Membres
            </TabsTrigger>
            <TabsTrigger value="services" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <Briefcase className="h-4 w-4 mr-2" /> Services
            </TabsTrigger>
            <TabsTrigger value="media" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <FolderPlus className="h-4 w-4 mr-2" /> Mediatheque
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <Settings className="h-4 w-4 mr-2" /> Parametres
            </TabsTrigger>
          </TabsList>

          <TabsContent value="messages">
            <MessagesTab />
          </TabsContent>
          <TabsContent value="projects">
            <ProjectsTab />
          </TabsContent>
          <TabsContent value="articles">
            <ArticlesTab />
          </TabsContent>
          <TabsContent value="members">
            <MembersTab />
          </TabsContent>
          <TabsContent value="services">
            <ServicesTab />
          </TabsContent>
          <TabsContent value="media">
            <MediaTab />
          </TabsContent>
          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function ArticlesTab() {
  const { data: articles, isLoading } = useArticles();
  const { mutate: createArticle } = useCreateArticle();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    slug: "",
    content: "",
    tags: "",
    readingTime: "5",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createArticle(
      {
        ...formData,
        tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean),
        readingTime: Number(formData.readingTime),
        published: true,
        publishedAt: new Date(),
      },
      {
        onSuccess: () => {
          setOpen(false);
          setFormData({
            title: "",
            excerpt: "",
            slug: "",
            content: "",
            tags: "",
            readingTime: "5",
          });
        },
      },
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Articles</CardTitle>
          <CardDescription>Gerez votre blog</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Nouvel Article
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Rediger un article</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Titre</Label>
                  <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label>Slug (URL)</Label>
                  <Input value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Resume (extrait)</Label>
                <Textarea value={formData.excerpt} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Contenu</Label>
                <Textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="min-h-[200px]" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tags (virgules)</Label>
                  <Input value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} placeholder="Web, IA, API" />
                </div>
                <div className="space-y-2">
                  <Label>Temps de lecture (min)</Label>
                  <Input type="number" value={formData.readingTime} onChange={(e) => setFormData({ ...formData, readingTime: e.target.value })} />
                </div>
              </div>
              <Button type="submit" className="w-full">
                Publier l'article
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div>Chargement...</div>
        ) : (
          <div className="grid gap-4">
            {articles?.map((article) => (
              <div key={article.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded bg-slate-100 flex items-center justify-center">
                    <Eye className="h-4 w-4 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{article.title}</h4>
                    <p className="text-sm text-muted-foreground">{article.viewCount || 0} vues - {article.readingTime || 5} min</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Modifier
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MediaTab() {
  const { data: mediaItems, isLoading } = useMedia();
  const { mutate: uploadMedia, isPending: isUploading } = useUploadMedia();
  const { mutate: deleteMedia } = useDeleteMedia();
  const [open, setOpen] = useState(false);
  const [filename, setFilename] = useState("");
  const [url, setUrl] = useState("");
  const [type, setType] = useState("image");

  const handleUpload = (e: FormEvent) => {
    e.preventDefault();
    uploadMedia(
      {
        filename,
        url,
        type,
      },
      {
        onSuccess: () => {
          setOpen(false);
          setFilename("");
          setUrl("");
          setType("image");
        },
      },
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Mediatheque</CardTitle>
          <CardDescription>Gerez vos images et fichiers</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Ajouter un fichier
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ajouter un media</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUpload} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Nom du fichier</Label>
                <Input value={filename} onChange={(e) => setFilename(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label>URL</Label>
                <Input value={url} onChange={(e) => setUrl(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Input value={type} onChange={(e) => setType(e.target.value)} placeholder="image, video, document" />
              </div>
              <Button type="submit" className="w-full" disabled={isUploading}>
                {isUploading ? "Ajout..." : "Ajouter"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div>Chargement...</div>
        ) : mediaItems?.length ? (
          <div className="grid gap-3">
            {mediaItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between border rounded-lg p-3 gap-3">
                <div className="min-w-0">
                  <p className="font-medium truncate">{item.filename}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.url}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded bg-slate-100">{item.type}</span>
                  <Button variant="ghost" size="icon" onClick={() => deleteMedia(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-12">Aucun media pour le moment.</p>
        )}
      </CardContent>
    </Card>
  );
}

function MessagesTab() {
  const { data: messages, isLoading } = useMessages();
  const { mutate: markMessageRead } = useMarkMessageRead();

  if (isLoading) return <div>Chargement...</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Messages recus</CardTitle>
        <CardDescription>Gerez les demandes de contact</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {messages?.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">Aucun message pour le moment.</p>
          ) : (
            messages?.map((msg) => (
              <div key={msg.id} className="p-4 rounded-xl border bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{msg.subject}</h4>
                    <p className="text-sm text-primary">{msg.email}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{new Date(msg.createdAt!).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{msg.message}</p>
                <div className="mt-2 pt-2 border-t flex justify-between items-center gap-3">
                  <span className="text-xs font-medium text-slate-500">De: {msg.name}</span>
                  {!msg.isRead ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Nouveau</span>
                      <Button size="sm" variant="outline" onClick={() => markMessageRead(msg.id)}>
                        <Check className="h-3 w-3 mr-1" /> Marquer lu
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">Lu</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectsTab() {
  const { data: projects, isLoading } = useProjects();
  const { mutate: createProject } = useCreateProject();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ title: "", description: "", slug: "", technologies: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createProject(
      {
        ...formData,
        technologies: formData.technologies.split(",").map((t) => t.trim()).filter(Boolean),
        status: "completed",
        featured: true,
      },
      {
        onSuccess: () => {
          setOpen(false);
          setFormData({ title: "", description: "", slug: "", technologies: "" });
        },
      },
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Projets</CardTitle>
          <CardDescription>Gerez votre portfolio</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Nouveau Projet
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ajouter un projet</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Titre</Label>
                <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Slug (URL)</Label>
                <Input value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Technologies (separees par virgule)</Label>
                <Input value={formData.technologies} onChange={(e) => setFormData({ ...formData, technologies: e.target.value })} placeholder="React, Node.js" />
              </div>
              <Button type="submit" className="w-full">
                Creer le projet
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div>Chargement...</div>
        ) : (
          <div className="grid gap-4">
            {projects?.map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-semibold">{project.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
                </div>
                <Button variant="ghost" size="sm">
                  Modifier
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ServicesTab() {
  const { data: services, isLoading } = useServices();
  const { mutate: createService, isPending: isCreating } = useCreateService();
  const { mutate: deleteService, isPending: isDeleting } = useDeleteService();
  const { mutateAsync: updateService, isPending: isUpdating } = useUpdateService();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", icon: "Code", order: "0" });
  const [editFormData, setEditFormData] = useState({ title: "", description: "", icon: "Code", order: "0" });

  const sortedServices = [...(services ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    createService(
      {
        title: formData.title,
        description: formData.description,
        icon: formData.icon || null,
        order: Number(formData.order) || 0,
      },
      {
        onSuccess: () => {
          setIsCreateOpen(false);
          setFormData({ title: "", description: "", icon: "Code", order: "0" });
        },
      },
    );
  };

  const handleEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingServiceId) return;
    updateService(
      {
        id: editingServiceId,
        service: {
          title: editFormData.title,
          description: editFormData.description,
          icon: editFormData.icon || null,
          order: Number(editFormData.order) || 0,
        },
      },
      {
        onSuccess: () => {
          setEditingServiceId(null);
          setEditFormData({ title: "", description: "", icon: "Code", order: "0" });
        },
      },
    );
  };

  const openEditModal = (service: { id: number; title: string; description: string; icon: string | null; order: number | null }) => {
    setEditingServiceId(service.id);
    setEditFormData({
      title: service.title,
      description: service.description,
      icon: service.icon || "Code",
      order: String(service.order ?? 0),
    });
  };

  const handleDelete = (id: number) => {
    if (!window.confirm("Supprimer ce service ?")) return;
    deleteService(id);
  };

  const handleMove = async (serviceId: number, direction: "up" | "down") => {
    const currentIndex = sortedServices.findIndex((item) => item.id === serviceId);
    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= sortedServices.length) return;

    const current = sortedServices[currentIndex];
    const target = sortedServices[targetIndex];

    await updateService({
      id: current.id,
      service: { order: target.order ?? targetIndex },
    });
    await updateService({
      id: target.id,
      service: { order: current.order ?? currentIndex },
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Services / Expertise</CardTitle>
          <CardDescription>Ajoutez, modifiez et reordonnez les contenus de la section Notre Expertise.</CardDescription>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Ajouter Service
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nouveau service</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Titre</Label>
                <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Icone (nom)</Label>
                  <Input value={formData.icon} onChange={(e) => setFormData({ ...formData, icon: e.target.value })} placeholder="Code" />
                </div>
                <div className="space-y-2">
                  <Label>Ordre</Label>
                  <Input type="number" value={formData.order} onChange={(e) => setFormData({ ...formData, order: e.target.value })} />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={isCreating}>
                {isCreating ? "Ajout..." : "Ajouter"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        <Dialog open={editingServiceId !== null} onOpenChange={(isOpen) => !isOpen && setEditingServiceId(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Modifier le service</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleEdit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Titre</Label>
                <Input value={editFormData.title} onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={editFormData.description} onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Icone (nom)</Label>
                  <Input value={editFormData.icon} onChange={(e) => setEditFormData({ ...editFormData, icon: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Ordre</Label>
                  <Input type="number" value={editFormData.order} onChange={(e) => setEditFormData({ ...editFormData, order: e.target.value })} />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={isUpdating}>
                {isUpdating ? "Mise a jour..." : "Enregistrer"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div>Chargement...</div>
        ) : sortedServices.length ? (
          <div className="grid gap-3">
            {sortedServices.map((service, index) => (
              <div key={service.id} className="flex items-center justify-between border rounded-lg p-3 gap-3">
                <div className="min-w-0">
                  <p className="font-medium truncate">
                    {service.title} <span className="text-xs text-muted-foreground">#{service.order ?? 0}</span>
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{service.description}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={isUpdating || index === 0}
                    onClick={() => handleMove(service.id, "up")}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={isUpdating || index === sortedServices.length - 1}
                    onClick={() => handleMove(service.id, "down")}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => openEditModal(service)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={isDeleting}
                    onClick={() => handleDelete(service.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-12">Aucun service pour le moment.</p>
        )}
      </CardContent>
    </Card>
  );
}

function SettingsTab() {
  const { data: settings, isLoading } = useSettings();
  const { mutate: updateSettings, isPending } = useUpdateSettings();
  const [formData, setFormData] = useState({
    organizationName: "",
    description: "",
    contactEmail: "",
    contactPhone: "",
    address: "",
    whatsapp: "",
    telegram: "",
    linkedin: "",
    github: "",
    seoTitle: "",
    seoDescription: "",
    themeColor: "#0056b3",
  });

  useEffect(() => {
    if (!settings) return;
    setFormData({
      organizationName: settings.organizationName || "",
      description: settings.description || "",
      contactEmail: settings.contactEmail || "",
      contactPhone: settings.contactPhone || "",
      address: settings.address || "",
      whatsapp: settings.whatsapp || "",
      telegram: settings.telegram || "",
      linkedin: settings.linkedin || "",
      github: settings.github || "",
      seoTitle: settings.seoTitle || "",
      seoDescription: settings.seoDescription || "",
      themeColor: settings.themeColor || "#0056b3",
    });
  }, [settings]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
  };

  if (isLoading) return <div>Chargement...</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Parametres du site</CardTitle>
        <CardDescription>Modifiez les informations globales visibles sur la plateforme.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nom organisation</Label>
              <Input value={formData.organizationName} onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Couleur theme</Label>
              <Input value={formData.themeColor} onChange={(e) => setFormData({ ...formData, themeColor: e.target.value })} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description globale</Label>
            <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={formData.contactEmail} onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Telephone</Label>
              <Input value={formData.contactPhone} onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Adresse</Label>
            <Input value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>WhatsApp</Label>
              <Input value={formData.whatsapp} onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Telegram</Label>
              <Input value={formData.telegram} onChange={(e) => setFormData({ ...formData, telegram: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>LinkedIn</Label>
              <Input value={formData.linkedin} onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>GitHub</Label>
              <Input value={formData.github} onChange={(e) => setFormData({ ...formData, github: e.target.value })} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>SEO titre</Label>
              <Input value={formData.seoTitle} onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>SEO description</Label>
              <Input value={formData.seoDescription} onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })} />
            </div>
          </div>

          <Button type="submit" disabled={isPending}>
            {isPending ? "Enregistrement..." : "Enregistrer les parametres"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function MembersTab() {
  const { data: members, isLoading } = useMembers();
  const { mutate: createMember } = useCreateMember();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", role: "", bio: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createMember(formData, {
      onSuccess: () => {
        setOpen(false);
        setFormData({ name: "", role: "", bio: "" });
      },
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Equipe</CardTitle>
          <CardDescription>Gerez les membres de l'equipe</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Ajouter Membre
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nouveau Membre</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Nom</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Input value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} />
              </div>
              <Button type="submit" className="w-full">
                Ajouter
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div>Chargement...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {members?.map((member) => (
              <div key={member.id} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
