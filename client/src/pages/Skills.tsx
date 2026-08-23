import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const domains = [
  {
    name: "Web",
    level: 90,
    tech: ["React", "Next.js", "Tailwind", "TypeScript"],
  },
  {
    name: "Mobile",
    level: 72,
    tech: ["React Native", "Flutter"],
  },
  {
    name: "API",
    level: 88,
    tech: ["Node.js", "Express", "REST", "Drizzle ORM"],
  },
  {
    name: "Data",
    level: 70,
    tech: ["SQLite", "ETL", "Analytics"],
  },
  {
    name: "IA",
    level: 58,
    tech: ["Prompt engineering", "LLM integration"],
  },
  {
    name: "Cloud",
    level: 67,
    tech: ["Docker", "CI/CD", "Monitoring"],
  },
];

export default function Skills() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container px-4 md:px-6 space-y-10">
          <header className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">Competences & Stack</h1>
            <p className="text-muted-foreground text-lg">
              Une vue claire de nos niveaux de maitrise par domaine et technologies.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {domains.map((domain) => (
              <div key={domain.name} className="content-box-compact space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display font-bold text-xl">{domain.name}</h2>
                  <span className="text-sm font-semibold">{domain.level}%</span>
                </div>
                <Progress value={domain.level} />
                <div className="flex flex-wrap gap-2">
                  {domain.tech.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

