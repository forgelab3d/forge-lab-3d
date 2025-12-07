import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { branding } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion } from "framer-motion";
import logoImage from "@assets/Generated_Image_December_05,_2025_-_1_20PM_1765140208026.png";

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/catalogo", label: "Catálogo" },
    { href: "/personalizacao", label: "Sob Medida" },
    { href: "/como-funciona", label: "Processo" },
    { href: "/projetos", label: "Projetos" },
    { href: "/sobre", label: "Sobre" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-border/40 py-2 shadow-sm"
          : "bg-transparent border-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors shadow-sm">
               <img src={logoImage} alt="ForgeLab3D Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-bold text-xl tracking-wider leading-none uppercase transition-colors ${scrolled ? "text-foreground" : "text-white"}`}>
                {branding.name}
              </span>
              <span className={`text-[10px] tracking-[0.2em] uppercase leading-none mt-1 transition-colors ${scrolled ? "text-muted-foreground" : "text-white/80"}`}>
                Print & Design
              </span>
            </div>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className={`text-sm font-medium tracking-wide transition-colors hover:text-primary relative py-1 uppercase font-heading ${
                  isActive(link.href) ? "text-primary" : (scrolled ? "text-muted-foreground" : "text-white/90 hover:text-white")
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary shadow-[0_0_10px_rgba(234,88,12,1)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            </Link>
          ))}
        </div>

        {/* CTA & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Button 
            variant="default" 
            size="sm" 
            className="hidden md:flex font-heading uppercase tracking-wider font-semibold shadow-[0_0_20px_-5px_rgba(234,88,12,0.6)] hover:shadow-[0_0_30px_-5px_rgba(234,88,12,0.8)] transition-all bg-primary hover:bg-orange-600 text-white border-none"
            asChild
          >
            <Link href="/contato">
              Orçamento
            </Link>
          </Button>

          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-foreground hover:bg-primary/10 hover:text-primary">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-border/50">
              <div className="flex flex-col gap-8 mt-10">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <a 
                        onClick={() => setIsOpen(false)}
                        className={`text-lg font-heading font-semibold uppercase tracking-wider ${
                          isActive(link.href) ? "text-primary" : "text-foreground/80"
                        }`}
                      >
                        {link.label}
                      </a>
                    </Link>
                  ))}
                </div>
                <div className="h-px bg-border/50 w-full" />
                <Button className="w-full font-heading uppercase" asChild onClick={() => setIsOpen(false)}>
                  <Link href="/contato">Pedir Orçamento</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
