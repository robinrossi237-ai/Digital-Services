import { useMemo, useState } from "react";
import { Github, Linkedin, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useMembers } from "@/hooks/use-content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const filters = [
  { id: "all", label: "Tous" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "mobile", label: "Mobile" },
  { id: "ia", label: "IA" },
  { id: "devops", label: "DevOps" },
];

export default function Team() {
  const { data: members, isLoading } = useMembers();
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredMembers = useMemo(() => {
    const list = members || [];
    if (activeFilter === "all") return list;

    return list.filter((member) => {
      const searchable = [
        member.role,
        member.bio || "",
        ...(member.specialties || []),
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(activeFilter);
    });
  }, [activeFilter, members]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-32 pb-20">
        <div className="container px-4 md:px-6 space-y-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-6 text-foreground">Notre Equipe</h1>
            <p className="text-xl text-muted-foreground">
              Des experts passionnes, reunis pour concevoir des produits utiles et durables.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                variant={activeFilter === filter.id ? "default" : "outline"}
                onClick={() => setActiveFilter(filter.id)}
                className="rounded-full"
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-72 bg-white rounded-2xl animate-pulse shadow-sm" />
              ))}
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="content-box text-center p-10 text-muted-foreground">
              Aucun membre ne correspond a ce filtre.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredMembers.map((member) => {
                const socialLinks =
                  member.socialLinks && typeof member.socialLinks === "object"
                    ? (member.socialLinks as Record<string, string>)
                    : {};

                return (
                  <div
                    key={member.id}
                    className="group content-box p-0 overflow-hidden"
                  >
                    <div className="p-8 text-center">
                      <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-blue-100 to-cyan-100 p-1 mb-6 group-hover:scale-110 transition-transform duration-300">
                        {member.avatarUrl ? (
                          <img src={member.avatarUrl} alt={member.name} className="w-full h-full rounded-full object-cover" />
                        ) : (
                          <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-3xl font-bold text-primary">
                            {member.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-xl mb-1">{member.name}</h3>
                      <p className="text-primary font-medium text-sm mb-4">{member.role}</p>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {member.bio || "Passionne par la technologie et l'innovation numerique."}
                      </p>

                      <div className="flex flex-wrap gap-2 justify-center mb-5">
                        {(member.specialties || []).slice(0, 4).map((specialty) => (
                          <Badge key={specialty} variant="outline">
                            {specialty}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex justify-center gap-4">
                        {socialLinks.github ? (
                          <a href={socialLinks.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                            <Github className="h-5 w-5" />
                          </a>
                        ) : null}
                        {socialLinks.linkedin ? (
                          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                            <Linkedin className="h-5 w-5" />
                          </a>
                        ) : null}
                        {socialLinks.portfolio ? (
                          <a href={socialLinks.portfolio} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-600 transition-colors">
                            <ExternalLink className="h-5 w-5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
