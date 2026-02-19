import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useMessages, useMembers, useProjects, useCreateMember, useCreateProject } from "@/hooks/use-content";
import { LogOut, Users, FolderPlus, MessageSquare, Plus, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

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
            <LogOut className="h-4 w-4 mr-2" /> Déconnexion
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
            <TabsTrigger value="media" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">
              <FolderPlus className="h-4 w-4 mr-2" /> Médiathèque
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
          <TabsContent value="media">
            <MediaTab />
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
  const [formData, setFormData] = useState({ title: "", excerpt: "", slug: "", content: "", tags: "", readingTime: "5" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createArticle({
      ...formData,
      tags: formData.tags.split(",").map(t => t.trim()),
      readingTime: parseInt(formData.readingTime),
      published: true,
      publishedAt: new Date()
    }, {
      onSuccess: () => {
        setOpen(false);
        setFormData({ title: "", excerpt: "", slug: "", content: "", tags: "", readingTime: "5" });
      }
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Articles</CardTitle>
          <CardDescription>Gérez votre blog</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> Nouvel Article</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Rédiger un article</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Titre</Label>
                  <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                </div>
                <div className="space-y-2">
                  <Label>Slug (URL)</Label>
                  <Input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Résumé (Extrait)</Label>
                <Textarea value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Contenu</Label>
                <Textarea value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="min-h-[200px]" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tags (virgules)</Label>
                  <Input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} placeholder="Web, IA, ..." />
                </div>
                <div className="space-y-2">
                  <Label>Temps de lecture (min)</Label>
                  <Input type="number" value={formData.readingTime} onChange={e => setFormData({...formData, readingTime: e.target.value})} />
                </div>
              </div>
              <Button type="submit" className="w-full">Publier l'article</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? <div>Chargement...</div> : (
          <div className="grid gap-4">
            {articles?.map(article => (
              <div key={article.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded bg-slate-100 flex items-center justify-center">
                    <Eye className="h-4 w-4 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{article.title}</h4>
                    <p className="text-sm text-muted-foreground">{article.viewCount || 0} vues • {article.readingTime || 5} min</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">Modifier</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MediaTab() {
  const [open, setOpen] = useState(false);
  const [fileUrl, setFileUrl] = useState("");
  const [filename, setFilename] = useState("");

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Médiathèque</CardTitle>
          <CardDescription>Gérez vos images et fichiers</CardDescription>
        </div>
        <Button onClick={() => setOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" /> Ajouter un fichier
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-center py-12">
          Le gestionnaire de médias est prêt. Vous pouvez commencer à organiser vos fichiers ici.
        </p>
      </CardContent>
    </Card>
  );
}

function MessagesTab() {
  const { data: messages, isLoading } = useMessages();

  if (isLoading) return <div>Chargement...</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Messages reçus</CardTitle>
        <CardDescription>Gérez les demandes de contact</CardDescription>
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
                  <span className="text-xs text-muted-foreground">
                    {new Date(msg.createdAt!).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{msg.message}</p>
                <div className="mt-2 pt-2 border-t flex justify-between items-center">
                  <span className="text-xs font-medium text-slate-500">De: {msg.name}</span>
                  {!msg.isRead && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Nouveau</span>}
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createProject({
      ...formData,
      technologies: formData.technologies.split(",").map(t => t.trim()),
      status: "completed",
      featured: true
    }, {
      onSuccess: () => {
        setOpen(false);
        setFormData({ title: "", description: "", slug: "", technologies: "" });
      }
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Projets</CardTitle>
          <CardDescription>Gérez votre portfolio</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> Nouveau Projet</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ajouter un projet</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Titre</Label>
                <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Slug (URL)</Label>
                <Input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Technologies (séparées par virgule)</Label>
                <Input value={formData.technologies} onChange={e => setFormData({...formData, technologies: e.target.value})} placeholder="React, Node.js, ..." />
              </div>
              <Button type="submit" className="w-full">Créer le projet</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? <div>Chargement...</div> : (
          <div className="grid gap-4">
            {projects?.map(project => (
              <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-semibold">{project.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">Modifier</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MembersTab() {
  const { data: members, isLoading } = useMembers();
  const { mutate: createMember } = useCreateMember();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", role: "", bio: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMember(formData, {
      onSuccess: () => {
        setOpen(false);
        setFormData({ name: "", role: "", bio: "" });
      }
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Équipe</CardTitle>
          <CardDescription>Gérez les membres de l'équipe</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> Ajouter Membre</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nouveau Membre</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Nom</Label>
                <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Rôle</Label>
                <Input value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} />
              </div>
              <Button type="submit" className="w-full">Ajouter</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? <div>Chargement...</div> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {members?.map(member => (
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
