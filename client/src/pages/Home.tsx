import { Layout } from "@/components/layout/Layout";
import { branding, categories, testimonials } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Box, Layers, Zap, Star } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/cinematic_3d_printing_close-up.png";
import qualityImage from "@assets/generated_images/mechanical_3d_printed_parts.png";

// Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="3D Printing Process" 
            className="w-full h-full object-cover"
          />
          {/* Fixed: Use black gradients for text contrast regardless of theme background color */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-3xl space-y-6"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-sm">
              <span className="w-8 h-0.5 bg-primary"></span>
              <span>{branding.tagline}</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-heading font-bold leading-tight text-white drop-shadow-md">
              Sua imaginação, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                Materializada.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl text-gray-200 max-w-xl leading-relaxed drop-shadow-sm">
              {branding.message} Especialistas em impressão 3D de alta fidelidade para colecionáveis, protótipos e decoração exclusiva.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="text-lg px-8 h-14 bg-primary hover:bg-orange-600 shadow-lg shadow-primary/20 transition-all font-heading font-bold uppercase tracking-wide text-white" asChild>
                <Link href="/catalogo">
                  Ver Catálogo <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white font-heading font-bold uppercase tracking-wide bg-transparent" asChild>
                <Link href="/personalizacao">
                  Projeto Sob Medida
                </Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeIn} className="pt-8 flex items-center gap-6 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Qualidade Premium</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Envio para todo Brasil</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Orçamento Rápido</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">O que nós forjamos</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Explore nossas categorias principais. De itens colecionáveis a soluções de engenharia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.slice(0, 3).map((cat, index) => (
              <Link key={cat.id} href={`/catalogo?cat=${cat.id}`}>
                <a className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/50">
                  {/* Image Background */}
                  <div className="absolute inset-0 bg-muted">
                    {/* Using generated images dynamically based on category */}
                    <img 
                      src={`/attached_assets/generated_images/${cat.image}`} 
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-300 group-hover:-translate-y-2">
                    <h3 className="text-2xl font-heading font-bold text-white mb-2 flex items-center gap-2">
                      {cat.name}
                      <ArrowRight className="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                    </h3>
                    <p className="text-gray-200 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100 font-medium leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </a>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Button variant="ghost" size="lg" className="text-primary hover:text-primary/80 hover:bg-primary/5 font-heading uppercase tracking-widest text-sm font-bold border border-primary/20 hover:border-primary/50" asChild>
              <Link href="/catalogo">Ver todas as categorias</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quality & Process Section */}
      <section className="py-24 bg-secondary/50 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
              <img src={qualityImage} alt="Quality Control" className="w-full h-auto" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </div>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  Engenharia de Precisão, <br />
                  <span className="text-primary">Acabamento Artesanal</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Não somos apenas "impressores". Somos makers obcecados por qualidade. Cada peça passa por um rigoroso processo de controle.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3 p-4 rounded-lg bg-background border border-border/50 shadow-sm">
                  <Box className="w-8 h-8 text-primary" />
                  <h4 className="font-heading font-bold text-lg">Materiais Premium</h4>
                  <p className="text-sm text-muted-foreground">PLA+, PETG e Resina de alta tenacidade das melhores marcas do mercado.</p>
                </div>
                <div className="space-y-3 p-4 rounded-lg bg-background border border-border/50 shadow-sm">
                  <Layers className="w-8 h-8 text-primary" />
                  <h4 className="font-heading font-bold text-lg">Alta Resolução</h4>
                  <p className="text-sm text-muted-foreground">Camadas de 0.1mm a 0.2mm para acabamento liso e detalhes nítidos.</p>
                </div>
                <div className="space-y-3 p-4 rounded-lg bg-background border border-border/50 shadow-sm">
                  <Zap className="w-8 h-8 text-primary" />
                  <h4 className="font-heading font-bold text-lg">Calibração Perfeita</h4>
                  <p className="text-sm text-muted-foreground">Máquinas ajustadas diariamente para tolerâncias dimensionais exatas.</p>
                </div>
                <div className="space-y-3 p-4 rounded-lg bg-background border border-border/50 shadow-sm">
                  <Star className="w-8 h-8 text-primary" />
                  <h4 className="font-heading font-bold text-lg">Pós-Processamento</h4>
                  <p className="text-sm text-muted-foreground">Lixamento, pintura e acabamento disponíveis sob consulta.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">O que dizem nossos clientes</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-card p-8 rounded-xl border border-border/50 relative shadow-sm hover:shadow-md transition-all">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
                  <span className="text-white font-serif text-2xl leading-none">"</span>
                </div>
                <div className="flex gap-1 mb-4 text-orange-400">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-heading font-bold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Tem uma ideia incrível?</h2>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Não deixe ela apenas na sua mente. Vamos materializar seu projeto hoje mesmo.
          </p>
          <Button size="lg" variant="secondary" className="h-16 px-10 text-lg font-heading font-bold uppercase tracking-wide text-primary hover:text-primary" asChild>
            <Link href="/contato">
              Solicitar Orçamento Grátis
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
