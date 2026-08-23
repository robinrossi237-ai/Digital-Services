import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Github, Mail, Phone, MapPin, Heart } from "lucide-react";
import logo from "@assets/Logo-comunaute-V2_1771414329793.png";
import { useSettings } from "@/hooks/use-content";

export function Footer() {
  const { data: settings } = useSettings();
  const organizationName = settings?.organizationName || "Digital Services";
  const description = settings?.description || "Nous transformons vos idees en solutions numeriques robustes et evolutives.";
  const contactEmail = settings?.contactEmail || "contact@digitalservices.com";
  const contactPhone = settings?.contactPhone || "+33 1 23 45 67 89";
  const address = settings?.address || "123 Avenue de l'Innovation, Paris, France";
  const linkedin = settings?.linkedin || "#";
  const github = settings?.github || "#";

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10 w-auto bg-white rounded p-1" />
              <span className="font-display font-bold text-2xl text-white">
                {organizationName}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href={github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors" aria-label="GitHub">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  A propos
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-primary transition-colors">
                  Competences
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-primary transition-colors">
                  Projets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Editorial</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/team" className="hover:text-primary transition-colors">
                  Equipe
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>API & Backend</li>
              <li>Consulting</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>{contactPhone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>{contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {organizationName}. Tous droits reserves.</p>
          <p className="flex items-center gap-1">
            Fait avec <Heart className="h-4 w-4 text-red-500 fill-red-500" /> par {organizationName}
          </p>
        </div>
      </div>
    </footer>
  );
}
