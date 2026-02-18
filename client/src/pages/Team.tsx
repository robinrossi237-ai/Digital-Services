import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useMembers } from "@/hooks/use-content";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Team() {
  const { data: members, isLoading } = useMembers();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-6 text-foreground">Notre Équipe</h1>
            <p className="text-xl text-muted-foreground">
              Des experts passionnés unis par une même vision : créer l'excellence digitale.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-white rounded-2xl animate-pulse shadow-sm" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {members?.map((member) => (
                <div key={member.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
                  <div className="p-8 text-center">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-blue-100 to-purple-100 p-1 mb-6 group-hover:scale-110 transition-transform duration-300">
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
                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                      {member.bio || "Passionné par la technologie et l'innovation numérique."}
                    </p>
                    
                    <div className="flex justify-center gap-4">
                      <button className="text-slate-400 hover:text-primary transition-colors">
                        <Github className="h-5 w-5" />
                      </button>
                      <button className="text-slate-400 hover:text-blue-600 transition-colors">
                        <Linkedin className="h-5 w-5" />
                      </button>
                      <button className="text-slate-400 hover:text-sky-500 transition-colors">
                        <Twitter className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
