import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";

const values = ["Excellence technique", "Collaboration", "Transparence", "Apprentissage continu"];
const domains = ["Web", "Mobile", "API", "Data", "IA", "Cloud"];
const stack = ["Node.js", "Express", "React", "TypeScript", "SQLite", "Docker"];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container px-4 md:px-6 space-y-10">
          <header className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">Qui sommes-nous</h1>
            <p className="text-muted-foreground text-lg">
              Digital Services est un collectif de developpeurs qui concoit des produits numeriques robustes,
              maintenables et orientes impact metier.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="content-box-compact">
              <h2 className="font-display font-bold text-xl mb-3">Histoire</h2>
              <p className="text-muted-foreground">
                Le groupe est ne autour de projets collaboratifs et d'une culture "build fast, build clean".
              </p>
            </div>
            <div className="content-box-compact">
              <h2 className="font-display font-bold text-xl mb-3">Mission</h2>
              <p className="text-muted-foreground">
                Livrer des plateformes utiles avec des standards de qualite professionnels.
              </p>
            </div>
            <div className="content-box-compact">
              <h2 className="font-display font-bold text-xl mb-3">Vision</h2>
              <p className="text-muted-foreground">
                Devenir une reference regionale en delivery full-stack et innovation produit.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display font-bold text-2xl">Valeurs</h2>
            <div className="flex flex-wrap gap-2">
              {values.map((value) => (
                <Badge key={value} variant="outline">
                  {value}
                </Badge>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display font-bold text-2xl">Domaines d'expertise</h2>
            <div className="flex flex-wrap gap-2">
              {domains.map((domain) => (
                <Badge key={domain}>{domain}</Badge>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display font-bold text-2xl">Stack technologique</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {stack.map((item) => (
                <div key={item} className="content-box-compact p-4 font-medium">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="content-box-compact">
            <h2 className="font-display font-bold text-2xl mb-3">Methodologie de travail</h2>
            <p className="text-muted-foreground">
              Nous travaillons en cycles courts, avec specification claire, revues de code, validation utilisateur
              et amelioration continue a chaque livraison.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

