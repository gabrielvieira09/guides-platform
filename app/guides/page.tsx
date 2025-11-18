"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, FileText, GraduationCap, HelpCircle, Target, Users, Wallet } from "lucide-react"
import Link from "next/link"

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <nav className="sticky top-0 z-50 bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/60 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2 cursor-pointer">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
              <span className="text-xl font-bold text-primary-foreground">GUIDES</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/institutions"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors cursor-pointer"
              >
                Instituições
              </Link>
              <Link
                href="/courses"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors cursor-pointer"
              >
                Cursos
              </Link>
              <Link
                href="/processes"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors cursor-pointer"
              >
                Processos Seletivos
              </Link>
              <Link
                href="/guides"
                className="text-primary-foreground hover:text-primary-foreground transition-colors cursor-pointer font-medium"
              >
                Guias
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Guias e Perguntas Frequentes</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Encontre todas as informações que você precisa para navegar pelo processo de admissão no ensino superior
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent cursor-pointer"
            onClick={() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })}
          >
            <HelpCircle className="h-6 w-6 text-primary" />
            <span className="text-sm font-medium">FAQ</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent cursor-pointer"
            onClick={() => document.getElementById("study-guides")?.scrollIntoView({ behavior: "smooth" })}
          >
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-sm font-medium">Guias de Estudo</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent cursor-pointer"
            onClick={() => document.getElementById("application-process")?.scrollIntoView({ behavior: "smooth" })}
          >
            <FileText className="h-6 w-6 text-primary" />
            <span className="text-sm font-medium">Processo de Inscrição</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent cursor-pointer"
            onClick={() => document.getElementById("financial-aid")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Wallet className="h-6 w-6 text-primary" />
            <span className="text-sm font-medium">Auxílio Financeiro</span>
          </Button>
        </div>

        {/* Study Guides Section */}
        <section id="study-guides" className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            Guias de Estudo
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Preparação para o ENEM
                </CardTitle>
                <CardDescription>Guia completo para se preparar para o Exame Nacional do Ensino Médio</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                  <li>• Cronograma de estudos</li>
                  <li>• Dicas por disciplina</li>
                  <li>• Simulados e exercícios</li>
                  <li>• Redação nota 1000</li>
                </ul>
                <Badge variant="secondary">Atualizado 2024</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  Vestibulares Específicos
                </CardTitle>
                <CardDescription>Preparação para vestibulares de universidades específicas</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                  <li>• FUVEST (USP)</li>
                  <li>• COMVEST (UNICAMP)</li>
                  <li>• UERJ</li>
                  <li>• Outras universidades</li>
                </ul>
                <Badge variant="secondary">Guias Específicos</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Escolha de Curso
                </CardTitle>
                <CardDescription>Como escolher o curso ideal para seu perfil e objetivos</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                  <li>• Teste vocacional</li>
                  <li>• Mercado de trabalho</li>
                  <li>• Perfil profissional</li>
                  <li>• Áreas em alta</li>
                </ul>
                <Badge variant="secondary">Orientação Vocacional</Badge>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Application Process Section */}
        <section id="application-process" className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
            <FileText className="h-8 w-8 text-primary" />
            Processo de Inscrição
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Passo a Passo - SISU</CardTitle>
                <CardDescription>Como se inscrever no Sistema de Seleção Unificada</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      1
                    </span>
                    <span>Faça o ENEM e obtenha sua nota</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      2
                    </span>
                    <span>Acesse o site do SISU no período de inscrições</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      3
                    </span>
                    <span>Escolha até 2 opções de curso</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      4
                    </span>
                    <span>Acompanhe as notas de corte diariamente</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      5
                    </span>
                    <span>Confirme sua matrícula se aprovado</span>
                  </li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Documentos Necessários</CardTitle>
                <CardDescription>Lista completa de documentos para matrícula</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>RG e CPF (originais e cópias)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Certificado de conclusão do Ensino Médio</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Histórico escolar do Ensino Médio</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Comprovante de residência</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Fotos 3x4 recentes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Comprovante de quitação eleitoral</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Certificado de reservista (homens)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Financial Aid Section */}
        <section id="financial-aid" className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
            <Wallet className="h-8 w-8 text-primary" />
            Auxílio Financeiro
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">ProUni</CardTitle>
                <CardDescription>Programa Universidade para Todos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Bolsas de estudo integrais e parciais em instituições privadas para estudantes de baixa renda.
                </p>
                <ul className="text-xs space-y-1">
                  <li>• Renda familiar até 3 salários mínimos</li>
                  <li>• Nota mínima de 450 no ENEM</li>
                  <li>• Não ter zerado a redação</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">FIES</CardTitle>
                <CardDescription>Fundo de Financiamento Estudantil</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Financiamento estudantil para cursos superiores em instituições privadas com juros baixos.
                </p>
                <ul className="text-xs space-y-1">
                  <li>• Renda familiar até 5 salários mínimos</li>
                  <li>• Nota mínima de 450 no ENEM</li>
                  <li>• Pagamento após formatura</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Bolsas Institucionais</CardTitle>
                <CardDescription>Programas das próprias universidades</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Bolsas oferecidas diretamente pelas instituições de ensino baseadas em mérito ou necessidade.
                </p>
                <ul className="text-xs space-y-1">
                  <li>• Bolsas de mérito acadêmico</li>
                  <li>• Auxílio socioeconômico</li>
                  <li>• Programas de monitoria</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
            <HelpCircle className="h-8 w-8 text-primary" />
            Perguntas Frequentes
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Qual a diferença entre SISU, ProUni e FIES?</AccordionTrigger>
              <AccordionContent>
                O SISU é o sistema de seleção para universidades públicas usando a nota do ENEM. O ProUni oferece bolsas
                em universidades privadas para estudantes de baixa renda. O FIES é um financiamento estudantil para
                pagar mensalidades em instituições privadas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Posso me inscrever em mais de um processo seletivo?</AccordionTrigger>
              <AccordionContent>
                Sim! Você pode se inscrever no SISU, ProUni, FIES e vestibulares específicos simultaneamente. Isso
                aumenta suas chances de conseguir uma vaga no ensino superior.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Como funciona o sistema de cotas?</AccordionTrigger>
              <AccordionContent>
                As cotas reservam vagas para estudantes de escolas públicas, pessoas com deficiência, pretos, pardos e
                indígenas. Existem diferentes modalidades de cotas com critérios específicos de renda e escolaridade.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Qual a nota mínima do ENEM para entrar na universidade?</AccordionTrigger>
              <AccordionContent>
                Não existe uma nota mínima universal. Cada curso e universidade tem sua própria nota de corte, que varia
                conforme a concorrência. Cursos mais concorridos têm notas de corte mais altas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Posso trocar de curso depois de matriculado?</AccordionTrigger>
              <AccordionContent>
                Sim, existem algumas opções: transferência interna (mudança de curso na mesma instituição),
                transferência externa (mudança para outra instituição) ou novo vestibular. Cada opção tem regras
                específicas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>Como escolher entre universidade pública e privada?</AccordionTrigger>
              <AccordionContent>
                Considere fatores como: qualidade do curso, localização, custos, infraestrutura, oportunidades de
                pesquisa e extensão. Universidades públicas são gratuitas mas mais concorridas. Privadas oferecem mais
                flexibilidade mas têm mensalidades.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>O que é EAD e vale a pena?</AccordionTrigger>
              <AccordionContent>
                EAD (Ensino a Distância) são cursos online com a mesma validade do presencial. É ideal para quem tem
                flexibilidade de horários, mora longe de centros urbanos ou trabalha. Requer disciplina e organização
                pessoal.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>Como funciona o calendário de inscrições?</AccordionTrigger>
              <AccordionContent>
                ENEM: inscrições em maio, provas em novembro. SISU: janeiro e junho. ProUni: após cada edição do SISU.
                FIES: processo contínuo. Vestibulares específicos: geralmente entre outubro e dezembro.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Call to Action */}
        <div className="text-center bg-muted/50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">Ainda tem dúvidas?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Nossa equipe está sempre disponível para ajudar você a navegar pelo processo de admissão no ensino superior.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="cursor-pointer">
              <Link href="/contact">Entre em Contato</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="cursor-pointer bg-transparent">
              <Link href="/institutions">Explorar Instituições</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
