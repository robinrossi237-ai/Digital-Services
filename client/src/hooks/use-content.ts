import { useMutation, useQuery } from "@tanstack/react-query";
import {
  type Article,
  type Media,
  type Member,
  type Message,
  type Project,
  type Service,
  type Setting,
} from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export const useMembers = () => {
  return useQuery<Member[]>({ queryKey: ["/api/members"] });
};

export const useCreateMember = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (member: any) => {
      const res = await apiRequest("POST", "/api/members", member);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
      toast({ title: "Succes", description: "Le membre a ete ajoute." });
    },
  });
};

export const useProjects = () => {
  return useQuery<Project[]>({ queryKey: ["/api/projects"] });
};

export const useCreateProject = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (project: any) => {
      const res = await apiRequest("POST", "/api/projects", project);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({ title: "Succes", description: "Le projet a ete cree." });
    },
  });
};

export const useArticles = () => {
  return useQuery<Article[]>({ queryKey: ["/api/articles"] });
};

export const useCreateArticle = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (article: any) => {
      const res = await apiRequest("POST", "/api/articles", article);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/articles"] });
      toast({ title: "Succes", description: "L'article a ete publie." });
    },
  });
};

export const useMessages = () => {
  return useQuery<Message[]>({ queryKey: ["/api/messages"] });
};

export const useSendMessage = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (message: any) => {
      const res = await apiRequest("POST", "/api/messages", message);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Message envoye", description: "Nous vous repondrons des que possible." });
    },
  });
};

export const useMarkMessageRead = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("PATCH", `/api/messages/${id}/read`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      toast({ title: "Succes", description: "Le message a ete marque comme lu." });
    },
  });
};

export const useServices = () => {
  return useQuery<Service[]>({ queryKey: ["/api/services"] });
};

export const useCreateService = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (service: any) => {
      const res = await apiRequest("POST", "/api/services", service);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      toast({ title: "Succes", description: "Le service a ete ajoute." });
    },
  });
};

export const useDeleteService = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/services/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      toast({ title: "Succes", description: "Le service a ete supprime." });
    },
  });
};

export const useUpdateService = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ id, service }: { id: number; service: any }) => {
      const res = await apiRequest("PUT", `/api/services/${id}`, service);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/services"] });
      toast({ title: "Succes", description: "Le service a ete mis a jour." });
    },
  });
};

export const useMedia = () => {
  return useQuery<Media[]>({ queryKey: ["/api/media"] });
};

export const useUploadMedia = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (media: any) => {
      const res = await apiRequest("POST", "/api/media/upload", media);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/media"] });
      toast({ title: "Succes", description: "Le fichier a ete ajoute." });
    },
  });
};

export const useDeleteMedia = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/media/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/media"] });
      toast({ title: "Succes", description: "Le fichier a ete supprime." });
    },
  });
};

export const useSettings = () => {
  return useQuery<Setting | null>({ queryKey: ["/api/settings"] });
};

export const useUpdateSettings = () => {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (settings: any) => {
      const res = await apiRequest("PUT", "/api/settings", settings);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({ title: "Succes", description: "Les parametres ont ete enregistres." });
    },
  });
};
