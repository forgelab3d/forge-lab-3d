import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-heading font-bold mb-4">Vamos Conversar?</h1>
              <p className="text-muted-foreground text-lg">
                Tem um projeto em mente? Preencha o formulário ou nos chame direto no WhatsApp. Respondemos em até 24h.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg">WhatsApp</h3>
                  <p className="text-muted-foreground">(11) 99999-9999</p>
                  <p className="text-xs text-muted-foreground">Atendimento ágil para orçamentos.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg">Email</h3>
                  <p className="text-muted-foreground">contato@forgelab3d.com.br</p>
                  <p className="text-xs text-muted-foreground">Para projetos corporativos e parcerias.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg">Horário de Atendimento</h3>
                  <p className="text-muted-foreground">Segunda a Sexta: 09h às 18h</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Envie uma mensagem</CardTitle>
              <CardDescription>Conte-nos um pouco sobre o que você precisa.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nome</label>
                    <Input placeholder="Seu nome" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input placeholder="seu@email.com" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Assunto</label>
                  <Input placeholder="Ex: Orçamento para Action Figure" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Mensagem</label>
                  <Textarea placeholder="Descreva seu projeto, medidas aproximadas e material desejado..." className="min-h-[120px]" />
                </div>

                <Button className="w-full font-heading uppercase font-bold text-lg h-12" type="submit">
                  Enviar Mensagem <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </Card>

        </div>
      </div>
    </Layout>
  );
}
