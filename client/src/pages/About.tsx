import { Layout } from "@/components/layout/Layout";
import { branding } from "@/lib/data";
import { Hammer } from "lucide-react";

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Hammer className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-heading font-bold">{branding.name}</h1>
              <p className="text-xl text-muted-foreground">{branding.positioning}</p>
            </div>
          </div>

          <div className="prose prose-invert prose-lg max-w-none">
            <p>
              A <strong>ForgeLab3D</strong> nasceu da paixão por transformar bits em átomos. Somos um estúdio focado em unir a precisão da engenharia com a liberdade artística da impressão 3D.
            </p>
            <p>
              Nosso laboratório conta com impressoras FDM de alta velocidade (como a Creality K1C) e máquinas de resina para detalhamento extremo. Mas nosso diferencial não é apenas a máquina: é o olhar técnico sobre cada projeto.
            </p>
            <h3 className="font-heading font-bold text-2xl mt-8 mb-4 text-foreground">Nossa Missão</h3>
            <p>
              Democratizar o acesso a peças personalizadas de alta qualidade, provando que a impressão 3D não é apenas para protótipos, mas para produtos finais duráveis e belos.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
