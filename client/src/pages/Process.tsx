import { Layout } from "@/components/layout/Layout";
import { faq } from "@/lib/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export default function Process() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Dúvidas Frequentes</span>
            <h1 className="text-4xl font-heading font-bold mb-6">Como Funciona</h1>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Entenda nossos prazos, materiais e garantias. Queremos que você tenha total segurança ao encomendar sua peça exclusiva.
            </p>

            <div className="space-y-6">
              <div className="p-6 bg-card rounded-xl border border-border/50">
                <h3 className="font-heading font-bold text-xl mb-4">Materiais Disponíveis</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-primary border-primary/30">PLA / PLA+</Badge>
                      <span className="text-xs text-muted-foreground uppercase font-bold">Mais Comum</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Plástico biodegradável de origem vegetal. Ótimo para decoração, figures e protótipos visuais. Rígido e com ótimo acabamento.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-blue-400 border-blue-400/30">PETG</Badge>
                      <span className="text-xs text-muted-foreground uppercase font-bold">Resistente</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Mesmo material de garrafas PET. Suporta calor moderado e impacto. Ideal para peças mecânicas, suportes e uso externo.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-purple-400 border-purple-400/30">Resina</Badge>
                      <span className="text-xs text-muted-foreground uppercase font-bold">Alta Fidelidade</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Cura UV líquida. Acabamento liso sem linhas visíveis. Perfeito para miniaturas de RPG, joias e colecionáveis detalhados.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/10 p-8 rounded-2xl border border-border/50">
            <h2 className="font-heading font-bold text-2xl mb-6">FAQ - Perguntas Frequentes</h2>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-heading font-semibold text-lg hover:text-primary transition-colors">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

        </div>
      </div>
    </Layout>
  );
}
