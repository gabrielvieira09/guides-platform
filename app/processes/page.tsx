"use client"

import { useState } from "react"
import {
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Circle,
  Filter,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"
import Link from "next/link"

const admissionProcesses = [
  {
    id: 1,
    name: "FUVEST 2026",
    institution: "Universidade de São Paulo",
    type: "Vestibular",
    status: "in-progress",
    registrationStart: "2025-08-18",
    registrationEnd: "2025-09-17",
    examDate: "2025-11-23",
    resultDate: "2026-01-23",
    fee: "R$ 192,00",
    applicationUrl: "https://fuvest.br",
    description: "Vestibular da USP para ingresso em 2024",
    requirements: [
      "Certificado de conclusão do Ensino Médio",
      "CPF",
      "RG",
      "Foto 3x4 recente",
      "Comprovante de pagamento da taxa",
    ],
    userStatus: "not-started",
    userProgress: 60,
    userNotes: "Já fiz a inscrição, preciso estudar para a prova",
  },
  {
    id: 2,
    name: "ENEM 2025",
    institution: "INEP/MEC",
    type: "Exame Nacional",
    status: "in-progress",
    registrationStart: "2025-05-24",
    registrationEnd: "2025-08-28",
    examDate: "2025-11-16",
    resultDate: "2026-01-13",
    fee: "R$ 85,00",
    applicationUrl: "https://enem.inep.gov.br",
    description: "Exame Nacional do Ensino Médio",
    requirements: [
      "CPF",
      "Documento de identidade",
      "Certificado de conclusão do Ensino Médio (para treineiros não é obrigatório)",
    ],
    userStatus: "registered",
    userProgress: 50,
    userNotes: "",
  },
  {
    id: 3,
    name: "SISU 2026/1",
    institution: "MEC",
    type: "Sistema de Seleção",
    status: "upcoming",
    registrationStart: "2026-01-17",
    registrationEnd: "2026-01-21",
    examDate: null,
    resultDate: "2026-01-30",
    fee: "Gratuito",
    applicationUrl: "https://sisu.mec.gov.br",
    description: "Sistema de Seleção Unificada - 1º semestre",
    requirements: ["Nota do ENEM 2025", "CPF", "Não ter zerado a redação do ENEM"],
    userStatus: "not-started",
    userProgress: 100,
    userNotes: "Consegui vaga em Engenharia na UFRJ!",
  },
  {
    id: 4,
    name: "Vestibular UNICAMP 2026",
    institution: "Universidade Estadual de Campinas",
    type: "Vestibular",
    status: "upcoming",
    registrationStart: "2025-08-01",
    registrationEnd: "2025-09-06",
    examDate: "2025-11-30",
    resultDate: "2026-01-23",
    fee: "R$ 170,00",
    applicationUrl: "https://comvest.unicamp.br",
    description: "Vestibular da UNICAMP",
    requirements: ["Certificado de conclusão do Ensino Médio", "CPF", "RG", "Foto 3x4", "Comprovante de pagamento"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 5,
    name: "ProUni 2026/1",
    institution: "MEC",
    type: "Programa de Bolsas",
    status: "upcoming",
    registrationStart: "2026-01-23",
    registrationEnd: "2026-01-26",
    examDate: null,
    resultDate: "2026-01-31",
    fee: "Gratuito",
    applicationUrl: "https://prouniportal.mec.gov.br",
    description: "Programa Universidade para Todos - Bolsas integrais e parciais",
    requirements: ["Nota do ENEM 2023", "Renda familiar comprovada", "Certificado de conclusão do Ensino Médio"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 6,
    name: "UERJ 2026",
    institution: "Universidade do Estado do Rio de Janeiro",
    type: "Vestibular",
    status: "upcoming",
    registrationStart: "2025-09-01",
    registrationEnd: "2025-10-15",
    examDate: "2025-12-15",
    resultDate: "2026-02-10",
    fee: "R$ 45,00",
    applicationUrl: "https://vestibular.uerj.br",
    description: "Exame de Qualificação da UERJ",
    requirements: ["Ensino Médio completo", "CPF", "RG", "Comprovante de pagamento"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 7,
    name: "FIES 2026",
    institution: "MEC/FNDE",
    type: "Financiamento",
    status: "upcoming",
    registrationStart: "2026-02-01",
    registrationEnd: "2026-12-31",
    examDate: null,
    resultDate: "Processo contínuo",
    fee: "Gratuito",
    applicationUrl: "https://fiesselecao.mec.gov.br",
    description: "Fundo de Financiamento Estudantil",
    requirements: ["Nota do ENEM", "Renda familiar até 5 salários mínimos", "Matrícula em instituição participante"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 8,
    name: "Vestibular UNESP 2026",
    institution: "Universidade Estadual Paulista",
    type: "Vestibular",
    status: "upcoming",
    registrationStart: "2025-09-10",
    registrationEnd: "2025-10-10",
    examDate: "2025-11-15",
    resultDate: "2026-01-25",
    fee: "R$ 185,00",
    applicationUrl: "https://vestibular.unesp.br",
    description: "Vestibular da UNESP",
    requirements: ["Ensino Médio completo", "CPF", "RG", "Taxa de inscrição"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 9,
    name: "Vestibular ITA 2026",
    institution: "Instituto Tecnológico de Aeronáutica",
    type: "Vestibular",
    status: "upcoming",
    registrationStart: "2025-05-20",
    registrationEnd: "2025-06-20",
    examDate: "2025-10-25",
    resultDate: "2026-01-30",
    fee: "R$ 200,00",
    applicationUrl: "https://vestibular.ita.br",
    description: "Vestibular do ITA - Uma das provas mais concorridas do país",
    requirements: ["Ensino Médio completo", "Idade máxima 23 anos", "Exame médico", "Taxa de inscrição"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 10,
    name: "Vestibular IME 2026",
    institution: "Instituto Militar de Engenharia",
    type: "Vestibular",
    status: "upcoming",
    registrationStart: "2025-05-15",
    registrationEnd: "2025-06-15",
    examDate: "2025-10-20",
    resultDate: "2026-02-15",
    fee: "R$ 150,00",
    applicationUrl: "https://ime.eb.mil.br",
    description: "Concurso de Admissão ao IME",
    requirements: ["Ensino Médio completo", "Idade entre 17 e 22 anos", "Exame médico", "Taxa de inscrição"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 11,
    name: "ENCCEJA 2026",
    institution: "INEP/MEC",
    type: "Certificação",
    status: "upcoming",
    registrationStart: "2026-05-27",
    registrationEnd: "2026-06-07",
    examDate: "2026-08-25",
    resultDate: "2026-10-15",
    fee: "Gratuito",
    applicationUrl: "https://encceja.inep.gov.br",
    description: "Exame Nacional para Certificação de Competências de Jovens e Adultos",
    requirements: ["Idade mínima 18 anos", "CPF", "Documento de identidade"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
  {
    id: 12,
    name: "Vestibular UFMG 2026",
    institution: "Universidade Federal de Minas Gerais",
    type: "Vestibular",
    status: "upcoming",
    registrationStart: "2025-09-05",
    registrationEnd: "2025-10-05",
    examDate: "2025-12-01",
    resultDate: "2026-02-01",
    fee: "R$ 150,00",
    applicationUrl: "https://vestibular.ufmg.br",
    description: "Vestibular da UFMG",
    requirements: ["Ensino Médio completo", "CPF", "RG", "Comprovante de pagamento"],
    userStatus: "not-started",
    userProgress: 0,
    userNotes: "",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "open":
      return "bg-green-500"
    case "upcoming":
      return "bg-blue-500"
    case "in-progress":
      return "bg-yellow-500"
    case "closed":
      return "bg-red-500"
    default:
      return "bg-gray-500"
  }
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case "open":
      return "Inscrições Abertas"
    case "upcoming":
      return "Em Breve"
    case "in-progress":
      return "Em Andamento"
    case "closed":
      return "Encerrado"
    default:
      return "Indefinido"
  }
}

const getUserStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-5 w-5 text-green-500" />
    case "in-progress":
    case "registered":
      return <AlertCircle className="h-5 w-5 text-yellow-500" />
    case "not-started":
      return <Circle className="h-5 w-5 text-gray-400" />
    default:
      return <Circle className="h-5 w-5 text-gray-400" />
  }
}

const getUserStatusLabel = (status: string) => {
  switch (status) {
    case "completed":
      return "Concluído"
    case "in-progress":
      return "Em Progresso"
    case "registered":
      return "Inscrito"
    case "not-started":
      return "Não Iniciado"
    default:
      return "Indefinido"
  }
}

export default function ProcessesPage() {
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [currentDate, setCurrentDate] = useState(new Date())

  const filteredProcesses = admissionProcesses.filter((process) => {
    if (selectedFilter !== "all" && process.status !== selectedFilter) return false
    if (selectedType !== "all" && process.type !== selectedType) return false
    return true
  })

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const getProcessDates = () => {
    const dates = new Set<string>()
    admissionProcesses.forEach((process) => {
      const regStart = new Date(process.registrationStart)
      const regEnd = new Date(process.registrationEnd)
      if (process.examDate) {
        const examDate = new Date(process.examDate)
        dates.add(examDate.toDateString())
      }
      dates.add(regStart.toDateString())
      dates.add(regEnd.toDateString())
    })
    return dates
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)
    const processDates = getProcessDates()
    const days = []

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>)
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      const isProcessDay = processDates.has(date.toDateString())

      days.push(
        <div
          key={day}
          className={`p-2 text-center text-sm border rounded cursor-pointer hover:bg-muted/50 ${
            isProcessDay ? "bg-green-100 border-green-300 text-green-800 font-medium" : "border-border"
          }`}
        >
          {day}
        </div>,
      )
    }

    return days
  }

  return (
    <div className="min-h-screen bg-background">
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
                className="text-primary-foreground hover:text-primary-foreground transition-colors cursor-pointer font-medium"
              >
                Processos Seletivos
              </Link>
              <Link
                href="/guides"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors cursor-pointer"
              >
                Guias
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="bg-primary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Processos Seletivos</h1>
            <p className="text-muted-foreground">Acompanhe vestibulares, ENEM e outros processos de admissão</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-80 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="open">Inscrições Abertas</SelectItem>
                      <SelectItem value="upcoming">Em Breve</SelectItem>
                      <SelectItem value="in-progress">Em Andamento</SelectItem>
                      <SelectItem value="closed">Encerrado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Tipo</Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Vestibular">Vestibular</SelectItem>
                      <SelectItem value="Exame Nacional">Exame Nacional</SelectItem>
                      <SelectItem value="Sistema de Seleção">Sistema de Seleção</SelectItem>
                      <SelectItem value="Programa de Bolsas">Programa de Bolsas</SelectItem>
                      <SelectItem value="Financiamento">Financiamento</SelectItem>
                      <SelectItem value="Certificação">Certificação</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1">
            <Tabs defaultValue="list" className="space-y-6">
              <TabsList>
                <TabsTrigger value="list">Lista</TabsTrigger>
                <TabsTrigger value="calendar">Calendário</TabsTrigger>
                <TabsTrigger value="timeline">Cronograma</TabsTrigger>
              </TabsList>

              <TabsContent value="list" className="space-y-6">
                <div className="flex items-center justify-between">
                  <p className="text-muted-foreground">Mostrando {filteredProcesses.length} processos</p>
                </div>

                <div className="grid gap-6">
                  {filteredProcesses.map((process) => (
                    <Card key={process.id} className="overflow-hidden">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <h3 className="text-xl font-semibold">{process.name}</h3>
                              <Badge variant="outline">{process.type}</Badge>
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(process.status)}`} />
                              <span className="text-sm text-muted-foreground">{getStatusLabel(process.status)}</span>
                            </div>
                            <p className="text-muted-foreground">{process.institution}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {getUserStatusIcon(process.userStatus)}
                            <span className="text-sm font-medium">{getUserStatusLabel(process.userStatus)}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">{process.description}</p>

                        {process.userStatus !== "not-started" && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Progresso</span>
                              <span>{process.userProgress}%</span>
                            </div>
                            <Progress value={process.userProgress} className="h-2" />
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-muted-foreground">INSCRIÇÕES</p>
                            <p className="text-sm">
                              {new Date(process.registrationStart).toLocaleDateString("pt-BR")} -{" "}
                              {new Date(process.registrationEnd).toLocaleDateString("pt-BR")}
                            </p>
                          </div>
                          {process.examDate && (
                            <div className="space-y-1">
                              <p className="text-xs font-medium text-muted-foreground">PROVA</p>
                              <p className="text-sm">{new Date(process.examDate).toLocaleDateString("pt-BR")}</p>
                            </div>
                          )}
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-muted-foreground">RESULTADO</p>
                            <p className="text-sm">{process.resultDate}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-muted-foreground">TAXA</p>
                            <p className="text-sm font-medium text-primary">{process.fee}</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-sm font-medium">Documentos Necessários:</h4>
                          <div className="grid md:grid-cols-2 gap-2">
                            {process.requirements.map((req, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <Checkbox id={`req-${process.id}-${index}`} />
                                <label htmlFor={`req-${process.id}-${index}`} className="text-sm">
                                  {req}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>

                        {process.userNotes && (
                          <div className="p-3 bg-muted rounded-lg">
                            <p className="text-sm font-medium mb-1">Suas anotações:</p>
                            <p className="text-sm text-muted-foreground">{process.userNotes}</p>
                          </div>
                        )}

                        <div className="flex gap-3">
                          <Button asChild className="cursor-pointer">
                            <a href={process.applicationUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Acessar Site
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="calendar">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Calendário de Processos Seletivos</CardTitle>
                        <CardDescription>Datas importantes destacadas em verde</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigateMonth("prev")}
                          className="cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-lg font-medium min-w-[200px] text-center">
                          {currentDate.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigateMonth("next")}
                          className="cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                        <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-2">{renderCalendar()}</div>
                    <div className="mt-4 flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
                        <span>Datas de processos seletivos</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline">
                <Card>
                  <CardHeader>
                    <CardTitle>Cronograma dos Processos</CardTitle>
                    <CardDescription>Linha do tempo com todos os processos seletivos</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {admissionProcesses
                        .sort(
                          (a, b) => new Date(a.registrationStart).getTime() - new Date(b.registrationStart).getTime(),
                        )
                        .map((process, index) => (
                          <div key={process.id} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full ${getStatusColor(process.status)}`} />
                              {index < admissionProcesses.length - 1 && <div className="w-0.5 h-16 bg-border mt-2" />}
                            </div>
                            <div className="flex-1 pb-8">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-medium">{process.name}</h4>
                                <Badge variant="outline" className="text-xs">
                                  {process.type}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{process.institution}</p>
                              <div className="text-xs text-muted-foreground">
                                <p>
                                  Inscrições: {new Date(process.registrationStart).toLocaleDateString("pt-BR")} -{" "}
                                  {new Date(process.registrationEnd).toLocaleDateString("pt-BR")}
                                </p>
                                {process.examDate && (
                                  <p>Prova: {new Date(process.examDate).toLocaleDateString("pt-BR")}</p>
                                )}
                                <p>Resultado: {process.resultDate}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
