import { Link } from "wouter";
import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';
import { ArrowRight, Code, Smartphone, PenTool, CheckCircle, Database, Server } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { useProjects } from "@/hooks/use-content";

export default function Home() {
  const { data: projects, isLoading } = useProjects();
  const featuredProjects = projects?.filter(p => p.featured).slice(0, 3) || [];

  const services = [
    {
      icon: <Code className="h-8 w-8 text-blue-500" />,
      title: "Développement Web",
      description: "Sites vitrines, e-commerce et applications web sur mesure utilisant les dernières technologies React et Node.js."
    },
    {
      icon: <Smartphone className="h-8 w-8 text-purple-500" />,
      title: "Applications Mobiles",
      description: "Applications natives et hybrides performantes pour iOS et Android pour toucher vos clients partout."
    },
    {
      icon: <PenTool className="h-8 w-8 text-pink-500" />,
      title: "UI/UX Design",
      description: "Interfaces modernes, intuitives et centrées sur l'utilisateur pour une expérience digitale inoubliable."
    },
    {
      icon: <Database className="h-8 w-8 text-green-500" />,
      title: "Base de Données",
      description: "Architecture de données robuste, sécurisée et scalable pour gérer vos informations critiques."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-900 pt-20">
        {/* Background Gradients */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px]" />
        
        <div className="container px-4 md:px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-sm mb-4">
              ✨ Innovation & Excellence Digitale
            </div>
            
            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-white leading-tight">
              Nous construisons le <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                <Typewriter
                  words={['Futur Digital', 'Web Moderne', 'Succès Mobile']}
                  loop={0}
                  cursor
                  cursorStyle='|'
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
              Digital Services transforme vos idées ambitieuses en réalités numériques. 
              Une équipe d'experts passionnés à votre service.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-full px-8 text-lg h-14 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                  Commencer un projet
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button size="lg" variant="outline" className="rounded-full px-8 text-lg h-14 bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white">
                  Voir nos réalisations
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">Notre Expertise</h2>
            <p className="text-muted-foreground text-lg">
              Des solutions complètes pour répondre à tous vos besoins technologiques avec précision et créativité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">Projets Récents</h2>
              <p className="text-muted-foreground text-lg">
                Découvrez comment nous aidons nos clients à atteindre leurs objectifs.
              </p>
            </div>
            <Link href="/projects">
              <Button variant="ghost" className="group text-primary hover:text-primary/80">
                Tout voir <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              // Loading skeletons
              [1, 2, 3].map((i) => (
                <div key={i} className="h-80 bg-slate-100 rounded-2xl animate-pulse" />
              ))
            ) : (
              featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-6">
            Prêt à lancer votre projet ?
          </h2>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Discutons de vos besoins et voyons comment nous pouvons vous aider à réussir votre transformation digitale.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-full bg-white text-primary hover:bg-blue-50 text-lg px-8 py-6 h-auto shadow-xl">
              Contactez-nous aujourd'hui
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
