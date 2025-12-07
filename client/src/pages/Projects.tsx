import { Layout } from "@/components/layout/Layout";
import { categories } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-heading font-bold mb-4">Galeria de Projetos</h1>
          <p className="text-muted-foreground text-lg">
            Uma seleção de trabalhos entregues que demonstram nossa capacidade técnica e artística.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl aspect-video border border-border/50">
              <img 
                src={`/attached_assets/generated_images/${cat.image}`} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2">Estudo de Caso</span>
                <h3 className="text-2xl font-heading font-bold text-white mb-2">{cat.name} Project Alpha</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                  Projeto desenvolvido com modelagem 3D personalizada e acabamento manual em pintura acrílica.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
