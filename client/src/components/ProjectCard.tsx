import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { type Project } from "@shared/schema";

const techColors: Record<string, string> = {
  "React": "bg-blue-100 text-blue-700 border-blue-200",
  "Node.js": "bg-green-100 text-green-700 border-green-200",
  "TypeScript": "bg-blue-50 text-blue-600 border-blue-100",
  "PostgreSQL": "bg-indigo-100 text-indigo-700 border-indigo-200",
  "Next.js": "bg-slate-100 text-slate-800 border-slate-200",
  "Tailwind": "bg-cyan-100 text-cyan-700 border-cyan-200",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <div className="group cursor-pointer h-full">
        <Card className="h-full overflow-hidden border-border/50 bg-card transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 hover:-translate-y-1">
          <div className="relative aspect-video overflow-hidden bg-slate-100">
            {project.thumbnailUrl ? (
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
                <span className="text-4xl font-display font-bold text-slate-200">DS</span>
              </div>
            )}
            <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
              <div className="transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0 bg-white text-foreground px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2">
                Voir le projet <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>
          <CardContent className="p-6">
            <div className="flex gap-2 mb-3 flex-wrap">
              {project.technologies?.slice(0, 3).map((tech) => (
                <Badge 
                  key={tech} 
                  variant="outline" 
                  className={`text-xs font-medium ${techColors[tech] || "bg-secondary text-secondary-foreground"}`}
                >
                  {tech}
                </Badge>
              ))}
              {(project.technologies?.length || 0) > 3 && (
                <Badge variant="outline" className="text-xs text-muted-foreground">
                  +{project.technologies!.length - 3}
                </Badge>
              )}
            </div>
            <h3 className="font-display font-bold text-xl mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm line-clamp-2">
              {project.description}
            </p>
          </CardContent>
        </Card>
      </div>
    </Link>
  );
}
