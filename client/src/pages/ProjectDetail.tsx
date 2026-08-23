import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { type Project } from "@shared/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ProjectDetailProps = {
  params?: {
    slug?: string;
  };
};

export default function ProjectDetail({ params }: ProjectDetailProps) {
  const slug = params?.slug ?? "";
  const { data: project, isLoading } = useQuery<Project>({
    queryKey: [`/api/projects/${slug}`],
    enabled: Boolean(slug),
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container px-4 md:px-6">
          <Link href="/projects">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" /> Retour aux projets
            </Button>
          </Link>

          {isLoading ? (
            <div className="h-80 bg-white rounded-2xl animate-pulse" />
          ) : !project ? (
            <div className="content-box text-center p-10">
              <h1 className="text-2xl font-display font-bold mb-2">Projet introuvable</h1>
              <p className="text-muted-foreground">Le projet demande n'existe pas ou a ete supprime.</p>
            </div>
          ) : (
            <article className="content-box p-0 overflow-hidden">
              <div className="aspect-video bg-slate-100">
                {project.thumbnailUrl ? (
                  <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover" />
                ) : null}
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    {(project.technologies || []).map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                    <Badge>{project.status || "completed"}</Badge>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold">{project.title}</h1>
                  <p className="text-muted-foreground text-lg">{project.description}</p>
                </div>

                {project.content ? (
                  <section>
                    <h2 className="text-xl font-semibold mb-2">Details</h2>
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{project.content}</p>
                  </section>
                ) : null}

                {project.galleryUrls?.length ? (
                  <section>
                    <h2 className="text-xl font-semibold mb-3">Galerie</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.galleryUrls.map((url) => (
                        <img
                          key={url}
                          src={url}
                          alt={project.title}
                          className="w-full h-56 object-cover rounded-xl ring-1 ring-slate-100/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
                        />
                      ))}
                    </div>
                  </section>
                ) : null}

                <div className="flex flex-wrap gap-3">
                  {project.repoUrl ? (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      <Button className="gap-2">
                        <Github className="h-4 w-4" /> Code source
                      </Button>
                    </a>
                  ) : null}
                  {project.demoUrl ? (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      <Button variant="outline" className="gap-2">
                        <ExternalLink className="h-4 w-4" /> Demo live
                      </Button>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
