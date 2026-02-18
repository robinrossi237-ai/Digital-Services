import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import logo from "@assets/Logo-comunaute-V2_1771414329793.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "Projets", href: "/projects" },
    { name: "Équipe", href: "/team" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative h-10 w-10 md:h-12 md:w-12 overflow-hidden rounded-lg bg-white shadow-md transition-transform duration-300 group-hover:scale-105">
              <img 
                src={logo} 
                alt="Digital Services Logo" 
                className="h-full w-full object-contain p-1"
              />
            </div>
            <span className={`font-display font-bold text-xl md:text-2xl tracking-tight transition-colors duration-300 ${scrolled ? 'text-foreground' : 'text-foreground md:text-white'}`}>
              Digital<span className="text-primary">Services</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href 
                    ? "text-primary font-semibold" 
                    : scrolled ? "text-foreground/80" : "text-white/90 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center gap-4">
                 <Link href="/admin">
                  <Button variant={scrolled ? "outline" : "secondary"} size="sm" className="gap-2">
                    <User className="h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => logout()}
                  className={scrolled ? "" : "text-white hover:bg-white/20"}
                >
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Link href="/contact">
                <Button 
                  variant={scrolled ? "default" : "secondary"} 
                  className={`rounded-full px-6 shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5`}
                >
                  Devis Gratuit
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-md ${scrolled ? 'text-foreground' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t animate-in slide-in-from-top-5">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-lg font-medium p-2 rounded-md hover:bg-gray-100 ${
                  location === link.href ? "text-primary bg-blue-50" : "text-foreground/80"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
             {user ? (
               <Link href="/admin" onClick={() => setIsOpen(false)}>
                  <Button className="w-full mt-2">Dashboard Admin</Button>
               </Link>
             ) : (
               <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full mt-2">Devis Gratuit</Button>
               </Link>
             )}
          </div>
        </div>
      )}
    </nav>
  );
}
