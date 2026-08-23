import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useServices } from "@/hooks/use-content";
import { Button } from "@/components/ui/button";

const fallbackServices = [
  { id: 1, title: "Developpement web", description: "Sites vitrine, plateformes metier et applications web sur mesure." },
  { id: 2, title: "Applications mobiles", description: "Applications Android/iOS avec une architecture evolutive." },
  { id: 3, title: "API & backend", description: "Conception d'API robustes, documentation et integration." },
  { id: 4, title: "UI/UX", description: "Parcours utilisateur, maquettes et systemes de composants." },
];

export default function Services() {
  const { data: services, isLoading } = useServices();
  const list = services?.length ? services : fallbackServices;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container px-4 md:px-6 space-y-10">
          <header className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">Services</h1>
            <p className="text-muted-foreground text-lg">
              Des prestations de bout en bout pour lancer, stabiliser et faire evoluer vos produits digitaux.
            </p>
          </header>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-44 bg-white rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {list.map((service) => (
                <div key={service.id} className="content-box-compact">
                  <h2 className="font-display font-bold text-xl mb-3">{service.title}</h2>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          )}

          <section className="content-box-compact flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-2xl">Parlons de votre besoin</h2>
              <p className="text-muted-foreground">Recevez une proposition technique adaptee a vos objectifs.</p>
            </div>
            <Link href="/contact">
              <Button size="lg">Nous contacter</Button>
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
