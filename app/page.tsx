"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Dumbbell, Target, Users, Star, ArrowRight, CheckCircle } from "lucide-react"

export default function PersonalTrainerPage() {
  const whatsappNumber = "5537988389356" // Substitua pelo número real
  const whatsappMessage = "Olá! Gostaria de agendar um treino personalizado com o Gabriel Oliver."

  const transformations = [
    {
      name: "Arthur Nunes",
      after: "/ArthureOliver.jpg",
      result: "Foco em emagrecimento e definição",
      testimonial: "Depois que o Gabriel fez a minha ficha de treino, eu senti um rendimento bem melhor do que minha antiga ficha!",
    },
    {
      name: "Maria Helena",
      after: "/lenaeOliver.jpg",
      result: "Mais saúde, energia e disposição",
      testimonial: "Com a orientação do Gabriel, meu corpo está mais forte, as dores foram embora e agora tenho mais disposição para aproveitar cada momento.",
    },
    {
      name: "Meire",
      after: "/ultimafoto.jpg",
      result: "Mais saúde, menos dores e muito mais ânimo",
      testimonial: "Depois que comecei a treinar com o Gabriel, sinto meu corpo mais saudável e resistente. As dores diminuíram e tenho muito mais ânimo no dia a dia.",
    },
  ]

  const services = [
    {
      icon: <Dumbbell className="h-8 w-8" />,
      title: "Treino Personalizado",
      description: "Programa de exercícios desenvolvido especificamente para seus objetivos e limitações.",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Dicas Nutricionais",
      description: "Orientação alimentar para potencializar seus resultados e manter um estilo de vida saudável.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Suporte Contínuo",
      description: "Acompanhamento constante via WhatsApp para tirar dúvidas e manter a motivação.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 to-accent/10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="text-sm font-medium">
                  Personal Trainer em Formação
                </Badge>
                <h1
                  className="text-4xl lg:text-6xl font-black text-balance"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Transforme seu Corpo e sua <span className="text-primary">Mente</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Método personalizado que vem transformando várias vidas. Sua jornada fitness começa com uma
                  uma aula diretamente comigo.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6"
                  onClick={() =>
                    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, "_blank")
                  }
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Avaliação Gratuita
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 bg-transparent"
                  onClick={() => {
                    const el = document.getElementById("feedbacks");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  Veja os Feedbacks
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">+50 alunos em transformação</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">5.0 (47 avaliações)</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="/gabrielpersonal.jpg"
                  alt="Personal Trainer Gabriel Oliver"
                  className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-2xl blur-3xl transform scale-105" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-black" style={{ fontFamily: "var(--font-montserrat)" }}>
              Sobre Mim
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Sou <strong>Gabriel Oliver</strong>, personal trainer em formação com mais de 3 anos de
              experiência em transformações corporais. Minha missão é ajudar pessoas a alcançarem seus objetivos através
              de treinos personalizados e dicas nutricionais.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-card p-8 rounded-2xl">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-black text-primary mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  50+
                </div>
                <p className="text-muted-foreground">Alunos em transformação</p>
              </div>
              <div>
                <div className="text-3xl font-black text-primary mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  3+
                </div>
                <p className="text-muted-foreground">Anos de Experiência</p>
              </div>
              <div>
                <div className="text-3xl font-black text-primary mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                  99%
                </div>
                <p className="text-muted-foreground">Feedbacks positivos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformations Section */}
      <section id="feedbacks" className="py-20 px-4 bg-muted/30 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-black" style={{ fontFamily: "var(--font-montserrat)" }}>
              Feedbacks
            </h2>
            <p className="text-xl text-muted-foreground">Veja os depoimentos de alguns dos meus alunos após passarem pelo meu treinamento personalizado!</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {transformations.map((transformation, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={transformation.after || "/placeholder.svg"}
                      alt={`Foto de ${transformation.name}`}
                      className="w-full h-64 object-cover object-center" // Adicionei object-center para centralizar a imagem
                    />
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-bold text-lg" style={{ fontFamily: "var(--font-montserrat)" }}>
                        {transformation.name}
                      </h3>
                      <p className="text-primary font-semibold">{transformation.result}</p>
                    </div>

                    <blockquote className="text-muted-foreground italic">"{transformation.testimonial}"</blockquote>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-black" style={{ fontFamily: "var(--font-montserrat)" }}>
              Pronto para sua <span className="text-primary">Transformação</span>?
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Agende seu treino persolizado agora e descubra como posso te ajudar a alcançar seus objetivos.
            </p>
          </div>

          <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div className="space-y-3">
                  <h3
                    className="font-bold text-lg flex items-center gap-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Avaliação Física Completa
                  </h3>
                  <p className="text-muted-foreground">Análise detalhada do seu condicionamento atual</p>
                </div>
                <div className="space-y-3">
                  <h3
                    className="font-bold text-lg flex items-center gap-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Plano Personalizado
                  </h3>
                  <p className="text-muted-foreground">Treino e dieta adaptados aos seus objetivos</p>
                </div>
                <div className="space-y-3">
                  <h3
                    className="font-bold text-lg flex items-center gap-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Acompanhamento 24/7
                  </h3>
                  <p className="text-muted-foreground">Suporte via WhatsApp para tirar dúvidas</p>
                </div>
                <div className="space-y-3">
                  <h3
                    className="font-bold text-lg flex items-center gap-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Resultados Garantidos
                  </h3>
                  <p className="text-muted-foreground">Método com 99% de feedbacks positivos!</p>
                </div>
              </div>

              <Button
                size="lg"
                className="text-lg px-12 py-6 w-full sm:w-auto"
                onClick={() =>
                  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, "_blank")
                }
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Agendar Treino Personalizado
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div>
            <h3 className="text-2xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Gabriel Oliver
            </h3>
            <p className="text-muted-foreground">Personal Trainer </p>
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, "_blank")
              }
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Fale Comigo no WhatsApp
            </Button>
          </div>

          <div className="pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © 2025 Gabriel Oliver. Todos os direitos reservados. <br></br>
              Faça seu site também com 10% de desconto se você veio pelo Gabriel,
              pesquise no instagram por{" "}
              <a
                href="https://instagram.com/nuness.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                @nuness.dev
              </a>
            </p>

          </div>
        </div>
      </footer>
    </div>
  )
}
