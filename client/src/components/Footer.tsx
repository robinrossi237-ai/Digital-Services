import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Heart } from "lucide-react";
import logo from "@assets/Logo-comunaute-V2_1771414329793.png";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10 w-auto bg-white rounded p-1" />
              <span className="font-display font-bold text-2xl text-white">
                Digital<span className="text-primary">Services</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Nous transformons vos idées en solutions numériques innovantes. 
              Votre partenaire de confiance pour le développement web, mobile et design.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link href="/projects" className="hover:text-primary transition-colors">Nos Projets</Link></li>
              <li><Link href="/team" className="hover:text-primary transition-colors">Notre Équipe</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Actualités</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Nos Services</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Développement Web</li>
              <li>Applications Mobiles</li>
              <li>UI/UX Design</li>
              <li>Marketing Digital</li>
              <li>Consulting IT</li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Avenue de l'Innovation,<br />Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>contact@digitalservices.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Digital Services. Tous droits réservés.</p>
          <p className="flex items-center gap-1">
            Fait avec <Heart className="h-4 w-4 text-red-500 fill-red-500" /> par Digital Services Team
          </p>
        </div>
      </div>
    </footer>
  );
}
