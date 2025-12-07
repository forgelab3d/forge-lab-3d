import { branding } from "@/lib/data";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold font-heading">
                FL
              </div>
              <span className="font-heading font-bold text-xl uppercase tracking-wide text-foreground">
                {branding.name}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {branding.message}
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="font-heading font-bold text-lg uppercase mb-6 text-foreground">Navegação</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/catalogo"><a className="hover:text-primary transition-colors">Catálogo Completo</a></Link></li>
              <li><Link href="/personalizacao"><a className="hover:text-primary transition-colors">Projetos Sob Medida</a></Link></li>
              <li><Link href="/como-funciona"><a className="hover:text-primary transition-colors">Como Funciona</a></Link></li>
              <li><Link href="/projetos"><a className="hover:text-primary transition-colors">Estudos de Caso</a></Link></li>
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h4 className="font-heading font-bold text-lg uppercase mb-6 text-foreground">Categorias</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/catalogo?cat=colecionaveis"><a className="hover:text-primary transition-colors">Colecionáveis & Geek</a></Link></li>
              <li><Link href="/catalogo?cat=decoracao"><a className="hover:text-primary transition-colors">Decoração & Design</a></Link></li>
              <li><Link href="/catalogo?cat=tecnicas"><a className="hover:text-primary transition-colors">Peças Técnicas</a></Link></li>
              <li><Link href="/catalogo?cat=acessorios"><a className="hover:text-primary transition-colors">Acessórios</a></Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-heading font-bold text-lg uppercase mb-6 text-foreground">Contato</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>WhatsApp: (11) 99999-9999</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>contato@forgelab3d.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>São Paulo, SP - Enviamos para todo Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {branding.name}. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Termos de Uso</a>
            <a href="#" className="hover:text-foreground">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
