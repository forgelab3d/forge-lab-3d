import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { MessageSquare, PenTool, Box, CheckCircle, Truck, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Custom() {
  const steps = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "1. Contato Inicial",
      desc: "Você nos envia sua ideia, desenho, foto ou arquivo 3D (STL/OBJ). Se não tiver o arquivo, descreva o que precisa."
    },
    {
      icon: <PenTool className="w-6 h-6" />,
      title: "2. Modelagem & Orçamento",
      desc: "Analisamos a viabilidade. Se precisar modelar do zero, passamos o orçamento do design + impressão."
    },
    {
      icon: <Box className="w-6 h-6" />,
      title: "3. Prototipagem Digital",
      desc: "Enviamos renders (imagens 3D) para você aprovar o visual antes de gastar material."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "4. Produção",
      desc: "Iniciamos a impressão com o material escolhido (PLA, PETG, Resina), seguido de acabamento e pintura se contratado."
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "5. Envio",
      desc: "Sua peça é embalada com proteção extra e enviada para seu endereço com rastreio."
    }
  ];

  return (
    <Layout>
      <div className="bg-primary/5 py-20 border-b border-border/50">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">ForgeLab3D Studio</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Projetos Sob Medida</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Não encontrou o que procurava? Nós criamos para você. Do conceito à peça física.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className={`relative flex gap-8 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  
                  {/* Icon Bubble */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-card border-2 border-primary flex items-center justify-center text-primary shadow-[0_0_15px_-3px_rgba(234,88,12,0.3)] shrink-0">
                    {step.icon}
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 bg-card p-6 rounded-xl border border-border/50 hover:border-primary/30 transition-colors shadow-lg">
                    <h3 className="font-heading font-bold text-xl mb-2 text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </div>

                  {/* Spacer for Desktop Layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 text-center p-10 bg-muted/20 rounded-2xl border border-dashed border-border">
            <h3 className="font-heading font-bold text-2xl mb-4">Pronto para começar?</h3>
            <p className="text-muted-foreground mb-8">Envie sua ideia agora mesmo pelo WhatsApp e receba um pré-orçamento.</p>
            <Button size="lg" className="font-heading uppercase font-bold text-lg px-8" asChild>
              <Link href="/contato">
                Iniciar Projeto <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
