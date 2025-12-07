import { Layout } from "@/components/layout/Layout";
import { categories, products } from "@/lib/data";
import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "wouter";

export default function Catalog() {
  const searchString = useSearch();
  
  // Parse search params from wouter's hook to ensure reactivity
  const searchParams = new URLSearchParams(searchString);
  const initialCategory = searchParams.get("cat") || "all";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  // Update selected category if URL changes (e.g. from footer links)
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <Layout>
      <div className="bg-muted/30 py-12 border-b border-border/50">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-heading font-bold mb-4">Catálogo Completo</h1>
          <p className="text-muted-foreground max-w-2xl">
            Explore nossa coleção de itens prontos para produção. Personalize cores, tamanhos e materiais.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 space-y-8 flex-shrink-0">
            <div>
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Buscar produtos..." 
                  className="pl-9 bg-background" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" /> Categorias
              </h3>
              <div className="flex flex-col gap-2">
                <Button 
                  variant={selectedCategory === "all" ? "default" : "ghost"} 
                  className={`justify-start w-full ${selectedCategory === "all" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                  onClick={() => setSelectedCategory("all")}
                >
                  Todos os Produtos
                </Button>
                {categories.map((cat) => (
                  <Button 
                    key={cat.id}
                    variant={selectedCategory === cat.id ? "default" : "ghost"} 
                    className={`justify-start w-full text-left h-auto py-2 whitespace-normal ${selectedCategory === cat.id ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      key={product.id}
                      className="group bg-card border border-border/50 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col"
                    >
                      <div className="aspect-square bg-muted relative overflow-hidden">
                        <img 
                          src={`/attached_assets/generated_images/${product.image}`} 
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button className="font-heading uppercase font-bold tracking-wider">
                            Ver Detalhes
                          </Button>
                        </div>
                      </div>
                      
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="mb-4">
                          <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
                            {categories.find(c => c.id === product.category)?.name}
                          </span>
                          <h3 className="font-heading font-bold text-xl leading-tight group-hover:text-primary transition-colors">
                            {product.name}
                          </h3>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-6 line-clamp-3 flex-grow">
                          {product.shortDescription}
                        </p>

                        <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Sob Encomenda</span>
                          <Button size="sm" variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 -mr-2">
                            <ShoppingBag className="w-4 h-4 mr-2" /> Orçar
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed border-border">
                  <p className="text-muted-foreground text-lg">Nenhum produto encontrado nesta categoria.</p>
                  <Button variant="link" onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}>
                    Limpar filtros
                  </Button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Layout>
  );
}
