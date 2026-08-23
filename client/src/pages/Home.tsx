import { Link } from "wouter";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { ArrowRight, Code, Smartphone, PenTool, Database, Globe, Server, Palette } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { useProjects, useServices } from "@/hooks/use-content";

const fallbackServices = [
  {
    id: 1,
    title: "Developpement Web",
    description: "Sites vitrines, e-commerce et applications web sur mesure.",
    icon: <Code className="h-8 w-8 text-blue-500" />,
  },
  {
    id: 2,
    title: "Applications Mobiles",
    description: "Applications natives et hybrides performantes pour iOS et Android.",
    icon: <Smartphone className="h-8 w-8 text-purple-500" />,
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Interfaces modernes et centrees sur l'utilisateur.",
    icon: <PenTool className="h-8 w-8 text-pink-500" />,
  },
  {
    id: 4,
    title: "Base de Donnees",
    description: "Architecture data robuste, securisee et evolutive.",
    icon: <Database className="h-8 w-8 text-green-500" />,
  },
];

function getServiceIcon(icon?: string) {
  const value = icon?.toLowerCase();
  if (value === "smartphone") return <Smartphone className="h-8 w-8 text-purple-500" />;
  if (value === "database") return <Database className="h-8 w-8 text-green-500" />;
  if (value === "server") return <Server className="h-8 w-8 text-indigo-500" />;
  if (value === "palette") return <Palette className="h-8 w-8 text-pink-500" />;
  if (value === "globe") return <Globe className="h-8 w-8 text-cyan-500" />;
  if (value === "pen" || value === "pentool") return <PenTool className="h-8 w-8 text-pink-500" />;
  return <Code className="h-8 w-8 text-blue-500" />;
}

export default function Home() {
  const { data: projects, isLoading: isProjectsLoading } = useProjects();
  const { data: services } = useServices();
  const featuredProjects = projects?.filter((p) => p.featured).slice(0, 3) || [];
  const serviceList =
    services?.length
      ? services.map((service) => ({ ...service, icon: getServiceIcon(service.icon ?? undefined) }))
      : fallbackServices;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative h-screen min-h-[620px] flex items-center justify-center overflow-hidden bg-slate-900 pt-20">
        <div className="absolute top-0 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px]" />

        <div className="container px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-sm mb-4">
              Innovation & Excellence Digitale
            </div>

            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-white leading-tight">
              Nous construisons le <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                <Typewriter
                  words={["Futur Digital", "Web Moderne", "Applications Performantes"]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
              Digital Services transforme vos idees ambitieuses en realites numeriques.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/projects">
                <Button size="lg" className="rounded-full px-8 text-lg h-14 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                  Voir nos projets
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/team">
                <Button size="lg" variant="outline" className="rounded-full px-8 text-lg h-14 bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white">
                  Decouvrir l'equipe
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="rounded-full px-8 text-lg h-14">
                  Nous contacter
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h2 className="font-display font-bold text-3xl">Qui sommes-nous</h2>
            <p className="text-muted-foreground text-lg">
              Un groupe de developpeurs full-stack axe produit, qualite de code et delivery collaboratif.
            </p>
            <Link href="/about">
              <Button variant="outline">Lire notre histoire</Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">Notre Expertise</h2>
            <p className="text-muted-foreground text-lg">
              Des solutions completes pour repondre a vos besoins technologiques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceList.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="content-box"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">Projets Recents</h2>
              <p className="text-muted-foreground text-lg">Decouvrez comment nous aidons nos clients a atteindre leurs objectifs.</p>
            </div>
            <Link href="/projects">
              <Button variant="ghost" className="group text-primary hover:text-primary/80">
                Tout voir <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isProjectsLoading
              ? [1, 2, 3].map((i) => <div key={i} className="h-80 bg-slate-100 rounded-2xl animate-pulse" />)
              : featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-6">Pret a lancer votre projet ?</h2>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Discutons de vos besoins et voyons comment accelerer votre transformation digitale.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-full bg-white text-primary hover:bg-blue-50 text-lg px-8 py-6 h-auto shadow-xl">
              Contactez-nous
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
