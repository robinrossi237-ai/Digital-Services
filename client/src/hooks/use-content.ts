import { useQuery, useMutation } from "@tanstack/react-query";
import { type Member, type Project, type Article, type Message, type Service, type Media } from "@shared/schema";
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
      toast({ title: "Succès", description: "Le membre a été ajouté." });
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
      toast({ title: "Succès", description: "Le projet a été créé." });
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
      toast({ title: "Succès", description: "L'article a été publié." });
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
      toast({ title: "Message envoyé", description: "Nous vous répondrons dès que possible." });
    },
  });
};

export const useServices = () => {
  return useQuery<Service[]>({ queryKey: ["/api/services"] });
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
      toast({ title: "Succès", description: "Le fichier a été ajouté." });
    },
  });
};
