import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { useProjects } from "@/hooks/use-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Get unique technologies for filter
  const allTechs = Array.from(new Set(projects?.flatMap(p => p.technologies || []) || []));

  const filteredProjects = projects?.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) || 
                          project.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || project.technologies?.includes(filter);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-6 text-foreground">Nos Réalisations</h1>
            <p className="text-xl text-muted-foreground">
              Explorez notre portfolio de projets innovants et découvrez notre savoir-faire technique.
            </p>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
              <Button 
                variant={filter === "all" ? "default" : "outline"} 
                onClick={() => setFilter("all")}
                className="rounded-full"
              >
                Tous
              </Button>
              {allTechs.map(tech => (
                <Button
                  key={tech}
                  variant={filter === tech ? "default" : "outline"}
                  onClick={() => setFilter(tech)}
                  className="rounded-full whitespace-nowrap"
                >
                  {tech}
                </Button>
              ))}
            </div>
            
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Rechercher un projet..." 
                className="pl-10 rounded-full bg-white"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-white rounded-2xl animate-pulse shadow-sm" />
              ))}
            </div>
          ) : filteredProjects?.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-dashed">
              <p className="text-lg text-muted-foreground">Aucun projet ne correspond à votre recherche.</p>
              <Button variant="link" onClick={() => {setFilter("all"); setSearch("");}}>Réinitialiser les filtres</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects?.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
