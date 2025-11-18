"use client"

import { useState, useMemo, useCallback } from "react"
import { Clock, MapPin, Star, Grid, List, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AdvancedFilter, type FilterState } from "@/components/advanced-filter"
import { ActiveFilters } from "@/components/active-filters"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import Link from "next/link"

const courses = [
  {
    id: 1,
    name: "Engenharia de Software",
    area: "Ciências Exatas",
    institution: "Universidade de São Paulo",
    institutionType: "Pública",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "São Paulo, SP",
    region: "Sudeste",
    rating: 4.8,
    students: 2500,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Curso focado no desenvolvimento de sistemas complexos e metodologias de engenharia de software.",
    subjects: ["Programação", "Algoritmos", "Banco de Dados", "Engenharia de Requisitos", "Arquitetura de Software"],
    careerPaths: ["Desenvolvedor", "Arquiteto de Software", "Gerente de Projetos", "Consultor Técnico"],
    marketDemand: "Alta",
    averageSalary: "R$ 8.500",
    image: "/images/cursos/engenharia-de-software.png",
  },
  {
    id: 2,
    name: "Medicina",
    area: "Ciências da Saúde",
    institution: "Universidade Federal do Rio de Janeiro",
    institutionType: "Pública",
    duration: "6 anos",
    durationYears: 6,
    modality: "Presencial",
    location: "Rio de Janeiro, RJ",
    region: "Sudeste",
    rating: 4.9,
    students: 1800,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação médica completa com foco em diagnóstico, tratamento e prevenção de doenças.",
    subjects: ["Anatomia", "Fisiologia", "Patologia", "Farmacologia", "Clínica Médica", "Cirurgia"],
    careerPaths: ["Clínico Geral", "Especialista", "Cirurgião", "Pesquisador"],
    marketDemand: "Muito Alta",
    averageSalary: "R$ 15.000",
    image: "/images/cursos/medicina.png",
  },
  {
    id: 3,
    name: "Administração",
    area: "Ciências Sociais Aplicadas",
    institution: "Fundação Getúlio Vargas",
    institutionType: "Privada",
    duration: "4 anos",
    durationYears: 4,
    modality: "Híbrido",
    location: "São Paulo, SP",
    region: "Sudeste",
    rating: 4.7,
    students: 3200,
    tuition: "R$ 3.200",
    tuitionValue: 3200,
    description: "Formação em gestão empresarial, estratégia e liderança organizacional.",
    subjects: ["Gestão Estratégica", "Marketing", "Finanças", "Recursos Humanos", "Operações"],
    careerPaths: ["Gerente", "Consultor", "Analista", "Empreendedor"],
    marketDemand: "Alta",
    averageSalary: "R$ 6.800",
    image: "/images/cursos/administracao.png",
  },
  {
    id: 4,
    name: "Psicologia",
    area: "Ciências Humanas",
    institution: "Pontifícia Universidade Católica",
    institutionType: "Privada",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "Rio de Janeiro, RJ",
    region: "Sudeste",
    rating: 4.6,
    students: 1500,
    tuition: "R$ 2.800",
    tuitionValue: 2800,
    description: "Estudo do comportamento humano e processos mentais com aplicações clínicas e organizacionais.",
    subjects: ["Psicologia Geral", "Neuropsicologia", "Psicologia Clínica", "Psicologia Social", "Terapias"],
    careerPaths: ["Psicólogo Clínico", "Psicólogo Organizacional", "Pesquisador", "Neuropsicólogo"],
    marketDemand: "Média",
    averageSalary: "R$ 4.500",
    image: "/images/cursos/psicologia.png",
  },
  {
    id: 5,
    name: "Técnico em Informática",
    area: "Ciências Exatas",
    institution: "Instituto Federal de Brasília",
    institutionType: "Técnica",
    duration: "2 anos",
    durationYears: 2,
    modality: "Presencial",
    location: "Brasília, DF",
    region: "Centro-Oeste",
    rating: 4.4,
    students: 800,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação técnica em desenvolvimento de sistemas e suporte em tecnologia da informação.",
    subjects: ["Programação Básica", "Redes", "Hardware", "Sistemas Operacionais", "Web Design"],
    careerPaths: ["Técnico em TI", "Desenvolvedor Junior", "Suporte Técnico", "Analista de Sistemas"],
    marketDemand: "Alta",
    averageSalary: "R$ 3.200",
    image: "/images/cursos/tecnico-em-informatica.png",
  },
  {
    id: 6,
    name: "Design Gráfico",
    area: "Linguística, Letras e Artes",
    institution: "Universidade Mackenzie",
    institutionType: "Privada",
    duration: "4 anos",
    durationYears: 4,
    modality: "EAD",
    location: "São Paulo, SP",
    region: "Sudeste",
    rating: 4.3,
    students: 1200,
    tuition: "R$ 1.800",
    tuitionValue: 1800,
    description: "Criação visual e comunicação através de elementos gráficos e digitais.",
    subjects: ["Teoria das Cores", "Typography", "Ilustração", "Design Digital", "Branding"],
    careerPaths: ["Designer Gráfico", "UI/UX Designer", "Diretor de Arte", "Freelancer"],
    marketDemand: "Média",
    averageSalary: "R$ 4.200",
    image: "/images/cursos/design-grafico.png",
  },
  {
    id: 7,
    name: "Engenharia Civil",
    area: "Engenharias",
    institution: "Universidade Federal de Minas Gerais",
    institutionType: "Pública",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "Belo Horizonte, MG",
    region: "Sudeste",
    rating: 4.7,
    students: 2800,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação em projetos, construção e manutenção de obras de infraestrutura.",
    subjects: ["Cálculo", "Física", "Resistência dos Materiais", "Estruturas", "Hidráulica", "Geotecnia"],
    careerPaths: ["Engenheiro Civil", "Gerente de Obras", "Consultor", "Empreiteiro"],
    marketDemand: "Alta",
    averageSalary: "R$ 7.200",
    image: "/images/cursos/engenharia-civil.png",
  },
  {
    id: 8,
    name: "Enfermagem",
    area: "Ciências da Saúde",
    institution: "Universidade Federal da Bahia",
    institutionType: "Pública",
    duration: "4 anos",
    durationYears: 4,
    modality: "Presencial",
    location: "Salvador, BA",
    region: "Nordeste",
    rating: 4.5,
    students: 1600,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação em cuidados de saúde, prevenção e promoção do bem-estar.",
    subjects: ["Anatomia", "Farmacologia", "Cuidados Intensivos", "Saúde Pública", "Pediatria"],
    careerPaths: ["Enfermeiro", "Enfermeiro Especialista", "Gestor de Saúde", "Pesquisador"],
    marketDemand: "Muito Alta",
    averageSalary: "R$ 5.800",
    image: "/images/cursos/enfermagem.png",
  },
  {
    id: 9,
    name: "Direito",
    area: "Ciências Sociais Aplicadas",
    institution: "Universidade de Brasília",
    institutionType: "Pública",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "Brasília, DF",
    region: "Centro-Oeste",
    rating: 4.6,
    students: 2200,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação jurídica completa com foco em legislação e prática advocatícia.",
    subjects: ["Direito Civil", "Direito Penal", "Direito Constitucional", "Processo Civil", "Direito Trabalhista"],
    careerPaths: ["Advogado", "Juiz", "Promotor", "Consultor Jurídico"],
    marketDemand: "Média",
    averageSalary: "R$ 6.500",
    image: "/images/cursos/direito.png",
  },
  {
    id: 10,
    name: "Ciência da Computação",
    area: "Ciências Exatas",
    institution: "Universidade Federal do Rio Grande do Sul",
    institutionType: "Pública",
    duration: "4 anos",
    durationYears: 4,
    modality: "Presencial",
    location: "Porto Alegre, RS",
    region: "Sul",
    rating: 4.8,
    students: 1900,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação em algoritmos, programação e desenvolvimento de sistemas computacionais.",
    subjects: ["Algoritmos", "Estruturas de Dados", "Inteligência Artificial", "Redes", "Banco de Dados"],
    careerPaths: ["Desenvolvedor", "Cientista de Dados", "Pesquisador", "Arquiteto de Software"],
    marketDemand: "Muito Alta",
    averageSalary: "R$ 9.200",
    image: "/images/cursos/ciencia-da-computacao.png",
  },
  {
    id: 11,
    name: "Pedagogia",
    area: "Ciências Humanas",
    institution: "Universidade Federal do Ceará",
    institutionType: "Pública",
    duration: "4 anos",
    durationYears: 4,
    modality: "EAD",
    location: "Fortaleza, CE",
    region: "Nordeste",
    rating: 4.3,
    students: 2500,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação de educadores para atuar na educação infantil e ensino fundamental.",
    subjects: ["Didática", "Psicologia da Educação", "Metodologias de Ensino", "Gestão Escolar", "Educação Inclusiva"],
    careerPaths: ["Professor", "Coordenador Pedagógico", "Diretor Escolar", "Consultor Educacional"],
    marketDemand: "Alta",
    averageSalary: "R$ 3.800",
    image: "/images/cursos/pedagogia.png",
  },
  {
    id: 12,
    name: "Arquitetura",
    area: "Ciências Sociais Aplicadas",
    institution: "Universidade Mackenzie",
    institutionType: "Privada",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "São Paulo, SP",
    region: "Sudeste",
    rating: 4.5,
    students: 1400,
    tuition: "R$ 3.500",
    tuitionValue: 3500,
    description: "Formação em projeto arquitetônico, planejamento urbano e design de espaços.",
    subjects: ["Projeto Arquitetônico","História da Arquitetura","Urbanismo","Tecnologia da Construção","Paisagismo",],
    careerPaths: ["Arquiteto", "Urbanista", "Designer de Interiores", "Consultor"],
    marketDemand: "Média",
    averageSalary: "R$ 6.200",
    image: "/images/cursos/arquitetura.png",
  },
  {
    id: 13,
    name: "Farmácia",
    area: "Ciências da Saúde",
    institution: "Universidade Federal de Santa Catarina",
    institutionType: "Pública",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "Florianópolis, SC",
    region: "Sul",
    rating: 4.6,
    students: 1200,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação em medicamentos, análises clínicas e assistência farmacêutica.",
    subjects: ["Farmacologia", "Química Farmacêutica", "Análises Clínicas", "Toxicologia", "Farmácia Clínica"],
    careerPaths: ["Farmacêutico", "Analista Clínico", "Pesquisador", "Consultor Farmacêutico"],
    marketDemand: "Alta",
    averageSalary: "R$ 5.500",
    image: "/images/cursos/farmacia.png",
  },
  {
    id: 14,
    name: "Engenharia Elétrica",
    area: "Engenharias",
    institution: "Instituto Tecnológico de Aeronáutica",
    institutionType: "Pública",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "São José dos Campos, SP",
    region: "Sudeste",
    rating: 4.9,
    students: 800,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação em sistemas elétricos, eletrônicos e de potência.",
    subjects: ["Circuitos Elétricos", "Eletrônica", "Sistemas de Potência", "Controle", "Telecomunicações"],
    careerPaths: ["Engenheiro Elétrico", "Engenheiro de Controle", "Consultor", "Pesquisador"],
    marketDemand: "Alta",
    averageSalary: "R$ 8.800",
    image: "/images/cursos/engenharia-eletrica.png",
  },
  {
    id: 15,
    name: "Jornalismo",
    area: "Ciências Sociais Aplicadas",
    institution: "Universidade Federal do Rio de Janeiro",
    institutionType: "Pública",
    duration: "4 anos",
    durationYears: 4,
    modality: "Presencial",
    location: "Rio de Janeiro, RJ",
    region: "Sudeste",
    rating: 4.4,
    students: 1800,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação em comunicação, produção de conteúdo e mídia digital.",
    subjects: ["Redação Jornalística", "Fotojornalismo", "Radiojornalismo", "Telejornalismo", "Jornalismo Digital"],
    careerPaths: ["Jornalista", "Editor", "Assessor de Imprensa", "Produtor de Conteúdo"],
    marketDemand: "Média",
    averageSalary: "R$ 4.200",
    image: "/images/cursos/jornalismo.png",
  },
  {
    id: 16,
    name: "Fisioterapia",
    area: "Ciências da Saúde",
    institution: "Universidade Cruzeiro do Sul",
    institutionType: "Privada",
    duration: "5 anos",
    durationYears: 5,
    modality: "Presencial",
    location: "São Paulo, SP",
    region: "Sudeste",
    rating: 4.2,
    students: 2200,
    tuition: "R$ 1.800",
    tuitionValue: 1800,
    description: "Formação em reabilitação física e prevenção de lesões.",
    subjects: ["Anatomia", "Cinesiologia", "Fisioterapia Ortopédica", "Neurologia", "Fisioterapia Respiratória"],
    careerPaths: ["Fisioterapeuta", "Fisioterapeuta Esportivo", "Pesquisador", "Consultor"],
    marketDemand: "Alta",
    averageSalary: "R$ 4.800",
    image: "/images/cursos/fisioterapia.png",
  },
  {
    id: 17,
    name: "Técnico em Mecânica",
    area: "Engenharias",
    institution: "Instituto Federal de São Paulo",
    institutionType: "Técnica",
    duration: "2 anos",
    durationYears: 2,
    modality: "Presencial",
    location: "São Paulo, SP",
    region: "Sudeste",
    rating: 4.5,
    students: 600,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação técnica em sistemas mecânicos e manutenção industrial.",
    subjects: ["Desenho Técnico", "Materiais", "Máquinas", "Soldagem", "Manutenção Industrial"],
    careerPaths: ["Técnico Mecânico", "Inspetor de Qualidade", "Supervisor de Manutenção", "Projetista"],
    marketDemand: "Alta",
    averageSalary: "R$ 4.200",
    image: "/images/cursos/tecnico-em-mecanica.png",
  },
  {
    id: 18,
    name: "Biologia",
    area: "Ciências Biológicas",
    institution: "Universidade Federal do Amazonas",
    institutionType: "Pública",
    duration: "4 anos",
    durationYears: 4,
    modality: "Presencial",
    location: "Manaus, AM",
    region: "Norte",
    rating: 4.3,
    students: 1100,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Estudo da vida e dos organismos vivos com foco na biodiversidade amazônica.",
    subjects: ["Botânica", "Zoologia", "Ecologia", "Genética", "Microbiologia", "Evolução"],
    careerPaths: ["Biólogo", "Pesquisador", "Consultor Ambiental", "Professor"],
    marketDemand: "Média",
    averageSalary: "R$ 4.500",
    image: "/images/cursos/biologia.png",
  },
  {
    id: 19,
    name: "Marketing Digital",
    area: "Ciências Sociais Aplicadas",
    institution: "Universidade Positivo",
    institutionType: "Privada",
    duration: "3 anos",
    durationYears: 3,
    modality: "EAD",
    location: "Curitiba, PR",
    region: "Sul",
    rating: 4.1,
    students: 3500,
    tuition: "R$ 1.200",
    tuitionValue: 1200,
    description: "Formação em estratégias digitais, redes sociais e e-commerce.",
    subjects: ["SEO/SEM", "Redes Sociais", "E-commerce", "Analytics", "Publicidade Digital"],
    careerPaths: ["Analista de Marketing", "Social Media", "Gestor de E-commerce", "Consultor Digital"],
    marketDemand: "Muito Alta",
    averageSalary: "R$ 5.200",
    image: "/images/cursos/marketing-digital.png",
  },
  {
    id: 20,
    name: "Gastronomia",
    area: "Ciências Sociais Aplicadas",
    institution: "Universidade Anhembi Morumbi",
    institutionType: "Privada",
    duration: "3 anos",
    durationYears: 3,
    modality: "Presencial",
    location: "São Paulo, SP",
    region: "Sudeste",
    rating: 4.0,
    students: 900,
    tuition: "R$ 2.200",
    tuitionValue: 2200,
    description: "Formação em artes culinárias, gestão gastronômica e empreendedorismo alimentar.",
    subjects: ["Técnicas Culinárias", "Panificação", "Enologia", "Gestão de Restaurantes", "Nutrição"],
    careerPaths: ["Chef", "Consultor Gastronômico", "Empresário", "Crítico Gastronômico"],
    marketDemand: "Média",
    averageSalary: "R$ 4.800",
    image: "/images/cursos/gastronomia.png",
  },
  {
    id: 21,
    name: "Sistemas de Informação",
    area: "Ciências Exatas",
    institution: "Universidade Federal de Goiás",
    institutionType: "Pública",
    duration: "4 anos",
    durationYears: 4,
    modality: "Híbrido",
    location: "Goiânia, GO",
    region: "Centro-Oeste",
    rating: 4.4,
    students: 1600,
    tuition: "Gratuita",
    tuitionValue: 0,
    description: "Formação em desenvolvimento e gestão de sistemas de informação empresariais.",
    subjects: ["Programação", "Banco de Dados", "Análise de Sistemas", "Gestão de TI", "Segurança da Informação"],
    careerPaths: ["Analista de Sistemas", "Gerente de TI", "Consultor", "Desenvolvedor"],
    marketDemand: "Alta",
    averageSalary: "R$ 7.800",
    image: "/images/cursos/sistemas-de-informacao.png",
  },
]

const courseFilterOptions = {
  types: ["Pública", "Privada", "Técnica"],
  regions: ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"],
  areas: [
    "Ciências Exatas",
    "Ciências da Saúde",
    "Ciências Humanas",
    "Ciências Sociais Aplicadas",
    "Ciências Biológicas",
    "Engenharias",
    "Linguística, Letras e Artes",
  ],
  modalities: ["Presencial", "EAD", "Híbrido"],
  tuitionRanges: [
    { value: "free", label: "Gratuita" },
    { value: "low", label: "Até R$ 1.000" },
    { value: "medium", label: "R$ 1.000 - R$ 3.000" },
    { value: "high", label: "R$ 3.000 - R$ 5.000" },
    { value: "premium", label: "Acima de R$ 5.000" },
  ],
  courseCounts: [
    { value: "short", label: "Até 2 anos" },
    { value: "medium", label: "2 - 4 anos" },
    { value: "long", label: "4 - 6 anos" },
    { value: "extended", label: "Mais de 6 anos" },
  ],
  studentCounts: [
    { value: "small", label: "Até 1.000" },
    { value: "medium", label: "1.000 - 5.000" },
    { value: "large", label: "Mais de 5.000" },
  ],
}

export default function CoursesPage() {
  const [filterState, setFilterState] = useState<FilterState>({
    search: "",
    types: [],
    regions: [],
    tuitionRange: "",
    courseCount: "",
    rating: [0],
    studentCount: "",
  })

  const [sortBy, setSortBy] = useState("relevance")
  const [selectedCourse, setSelectedCourse] = useState<(typeof courses)[0] | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 7

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Search filter
      if (
        filterState.search &&
        !course.name.toLowerCase().includes(filterState.search.toLowerCase()) &&
        !course.area.toLowerCase().includes(filterState.search.toLowerCase())
      ) {
        return false
      }

      // Type filter (institution type)
      if (filterState.types.length > 0 && !filterState.types.includes(course.institutionType)) {
        return false
      }

      // Region filter
      if (filterState.regions.length > 0 && !filterState.regions.includes(course.region)) {
        return false
      }

      // Rating filter
      if (filterState.rating[0] > 0 && course.rating < filterState.rating[0]) {
        return false
      }

      // Tuition range filter
      if (filterState.tuitionRange) {
        const tuitionValue = course.tuitionValue || 0
        switch (filterState.tuitionRange) {
          case "free":
            if (tuitionValue > 0) return false
            break
          case "low":
            if (tuitionValue > 1000) return false
            break
          case "medium":
            if (tuitionValue < 1000 || tuitionValue > 3000) return false
            break
          case "high":
            if (tuitionValue < 3000 || tuitionValue > 5000) return false
            break
          case "premium":
            if (tuitionValue < 5000) return false
            break
        }
      }

      // Duration filter (using courseCount field for duration)
      if (filterState.courseCount) {
        switch (filterState.courseCount) {
          case "short":
            if (course.durationYears > 2) return false
            break
          case "medium":
            if (course.durationYears < 2 || course.durationYears > 4) return false
            break
          case "long":
            if (course.durationYears < 4 || course.durationYears > 6) return false
            break
          case "extended":
            if (course.durationYears < 6) return false
            break
        }
      }

      // Student count filter
      if (filterState.studentCount) {
        switch (filterState.studentCount) {
          case "small":
            if (course.students > 1000) return false
            break
          case "medium":
            if (course.students < 1000 || course.students > 5000) return false
            break
          case "large":
            if (course.students < 5000) return false
            break
        }
      }

      return true
    })
  }, [filterState])

  const sortedCourses = useMemo(() => {
    const sorted = [...filteredCourses]
    switch (sortBy) {
      case "name":
        return sorted.sort((a, b) => a.name.localeCompare(b.name))
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating)
      case "duration":
        return sorted.sort((a, b) => a.durationYears - b.durationYears)
      case "demand":
        const demandOrder = { "Muito Alta": 4, Alta: 3, Média: 2, Baixa: 1 }
        return sorted.sort(
          (a, b) =>
            (demandOrder[b.marketDemand as keyof typeof demandOrder] || 0) -
            (demandOrder[a.marketDemand as keyof typeof demandOrder] || 0),
        )
      default:
        return sorted
    }
  }, [filteredCourses, sortBy])

  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return sortedCourses.slice(startIndex, endIndex)
  }, [sortedCourses, currentPage])

  const totalPages = Math.ceil(sortedCourses.length / itemsPerPage)

  const activeFiltersCount = useMemo(() => {
    let count = 0
    if (filterState.search) count++
    count += filterState.types.length
    count += filterState.regions.length
    if (filterState.tuitionRange) count++
    if (filterState.courseCount) count++
    if (filterState.studentCount) count++
    if (filterState.rating[0] > 0) count++
    return count
  }, [filterState])

  const handleFilterChange = (newFilters: FilterState) => {
    setFilterState(newFilters)
  }

  const handleApplyFilters = () => {
    console.log("Filters applied:", filterState)
  }

  const handleClearFilters = () => {
    setFilterState({
      search: "",
      types: [],
      regions: [],
      tuitionRange: "",
      courseCount: "",
      rating: [0],
      studentCount: "",
    })
  }

  const handleRemoveFilter = useCallback(
    (key: keyof FilterState, value?: string) => {
      if (key === "types" || key === "regions") {
        const currentArray = filterState[key]
        const newArray = value ? currentArray.filter((item) => item !== value) : []
        setFilterState((prev) => ({ ...prev, [key]: newArray }))
      } else if (key === "rating") {
        setFilterState((prev) => ({ ...prev, [key]: [0] }))
      } else {
        setFilterState((prev) => ({ ...prev, [key]: key === "search" ? "" : "" }))
      }
      setCurrentPage(1)
    },
    [filterState],
  )

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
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
                className="text-primary-foreground hover:text-primary-foreground transition-colors cursor-pointer font-medium"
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
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors cursor-pointer"
              >
                Guias
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-primary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Descobrir Cursos</h1>
          <p className="text-muted-foreground">
            Explore cursos superiores e técnicos de todas as áreas do conhecimento
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 space-y-6">
            <AdvancedFilter
              filterState={filterState}
              onFilterChange={handleFilterChange}
              onApplyFilters={handleApplyFilters}
              onClearFilters={handleClearFilters}
              filterOptions={courseFilterOptions}
              activeFiltersCount={activeFiltersCount}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Active Filters */}
            <ActiveFilters
              filterState={filterState}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={handleClearFilters}
            />

            {/* Results Header */}
            <div className="flex items-center justify-between mb-6 mt-6">
              <div>
                <p className="text-muted-foreground">
                  Mostrando <span className="font-medium text-foreground">{paginatedCourses.length}</span> de{" "}
                  <span className="font-medium text-foreground">{sortedCourses.length}</span> cursos
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Mais relevantes</SelectItem>
                    <SelectItem value="name">Nome A-Z</SelectItem>
                    <SelectItem value="rating">Melhor avaliados</SelectItem>
                    <SelectItem value="duration">Menor duração</SelectItem>
                    <SelectItem value="demand">Maior demanda</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex border border-border rounded-md">
                  <Button variant="ghost" size="sm" className="rounded-r-none cursor-pointer">
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="rounded-l-none border-l cursor-pointer">
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Course Cards */}
            <div className="grid gap-6">
              {paginatedCourses.length > 0 ? (
                paginatedCourses.map((course) => (
                  <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-80 aspect-video md:aspect-square">
                        <img
                          src={course.image || "/placeholder.svg"}
                          alt={course.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{course.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                              <Badge variant="outline">{course.area}</Badge>
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {course.duration}
                              </div>
                              <Badge variant="secondary">{course.modality}</Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center">
                                <GraduationCap className="h-4 w-4 mr-1" />
                                {course.institution}
                              </div>
                              <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-1" />
                                {course.location}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="text-sm font-medium ml-1">{course.rating}</span>
                              </div>
                              <span className="text-sm text-muted-foreground">•</span>
                              <span className="text-sm text-muted-foreground">{course.students} estudantes</span>
                              <span className="text-sm text-muted-foreground">•</span>
                              <span className="text-sm font-medium text-primary">{course.tuition}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{course.description}</p>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <h4 className="text-sm font-medium mb-2">Principais Matérias:</h4>
                            <div className="flex flex-wrap gap-1">
                              {course.subjects.slice(0, 3).map((subject, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {subject}
                                </Badge>
                              ))}
                              {course.subjects.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{course.subjects.length - 3} mais
                                </Badge>
                              )}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium mb-2">Áreas de Atuação:</h4>
                            <div className="flex flex-wrap gap-1">
                              {course.careerPaths.slice(0, 2).map((career, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {career}
                                </Badge>
                              ))}
                              {course.careerPaths.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{course.careerPaths.length - 2} mais
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mb-4 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Demanda:</span>
                            <Badge
                              variant={
                                course.marketDemand === "Muito Alta"
                                  ? "default"
                                  : course.marketDemand === "Alta"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {course.marketDemand}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Salário médio:</span>
                            <span className="font-medium text-primary">{course.averageSalary}</span>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <Button className="flex-1 cursor-pointer" onClick={() => setSelectedCourse(course)}>
                            Ver Detalhes
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Nenhum curso encontrado com os filtros aplicados.</p>
                  <Button variant="outline" onClick={handleClearFilters} className="mt-4 bg-transparent cursor-pointer">
                    Limpar Filtros
                  </Button>
                </div>
              )}
            </div>

            {/* Pagination */}
            {sortedCourses.length > 0 && (
              <div className="flex items-center justify-center mt-12">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="cursor-pointer"
                  >
                    Anterior
                  </Button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    const page = i + 1
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        onClick={() => handlePageChange(page)}
                        className="cursor-pointer"
                      >
                        {page}
                      </Button>
                    )
                  })}
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="text-muted-foreground">...</span>
                      <Button variant="outline" onClick={() => handlePageChange(totalPages)} className="cursor-pointer">
                        {totalPages}
                      </Button>
                    </>
                  )}
                  <Button
                    variant="outline"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="cursor-pointer"
                  >
                    Próximo
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={!!selectedCourse} onOpenChange={() => setSelectedCourse(null)}>
        <DialogContent className="sm:max-w-lg">
          {selectedCourse && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedCourse.name}</DialogTitle>
                <DialogDescription>{selectedCourse.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="aspect-video w-full">
                  <img
                    src={selectedCourse.image || "/placeholder.svg"}
                    alt={selectedCourse.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Área:</span>
                    <Badge variant="outline">{selectedCourse.area}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Instituição:</span>
                    <span>{selectedCourse.institution}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duração:</span>
                    <span>{selectedCourse.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Modalidade:</span>
                    <Badge variant="secondary">{selectedCourse.modality}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Avaliação:</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{selectedCourse.rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mensalidade:</span>
                    <span className="font-medium text-primary">{selectedCourse.tuition}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
