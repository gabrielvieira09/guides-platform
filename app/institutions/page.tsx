"use client"

import { useState, useMemo, useEffect, useCallback } from "react"
import { MapPin, Users, Star, Grid, List, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AdvancedFilter, type FilterState } from "@/components/advanced-filter"
import { ActiveFilters } from "@/components/active-filters"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

const institutions = [
  {
    id: 1,
    name: "Universidade de São Paulo",
    type: "Pública",
    location: "São Paulo, SP",
    region: "Sudeste",
    courses: 247,
    students: 95000,
    rating: 4.8,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/usp.webp",
    description: "A maior universidade pública do Brasil, reconhecida internacionalmente pela excelência em ensino e pesquisa.",
    infrastructure: ["Bibliotecas", "Laboratórios", "Hospital Universitário", "Museus"],
    highlights: ["Melhor universidade da América Latina", "200+ programas de pós-graduação"],
  },
  {
    id: 2,
    name: "Pontifícia Universidade Católica do Rio de Janeiro",
    type: "Privada",
    location: "Rio de Janeiro, RJ",
    region: "Sudeste",
    courses: 156,
    students: 23000,
    rating: 4.6,
    tuition: "R$ 2.800 - R$ 4.200",
    tuitionValue: 3500,
    image: "/images/instituicoes/universidade-catolica-do-rio-de-janeiro.png",
    description: "Universidade privada de excelência, conhecida pela qualidade do ensino e inovação tecnológica.",
    infrastructure: ["Campus moderno", "Laboratórios de ponta", "Incubadora de empresas"],
    highlights: ["Top 5 universidades privadas", "Forte conexão com o mercado"],
  },
  {
    id: 3,
    name: "Instituto Federal de Brasília",
    type: "Técnica",
    location: "Brasília, DF",
    region: "Centro-Oeste",
    courses: 89,
    students: 15000,
    rating: 4.4,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/if-brasilia.png",
    description: "Instituto federal focado em educação técnica e tecnológica de qualidade.",
    infrastructure: ["Oficinas especializadas", "Laboratórios técnicos", "Biblioteca digital"],
    highlights: ["Ensino técnico gratuito", "Alta empregabilidade dos formandos"],
  },
  {
    id: 4,
    name: "Universidade Federal do Rio Grande do Sul",
    type: "Pública",
    location: "Porto Alegre, RS",
    region: "Sul",
    courses: 198,
    students: 42000,
    rating: 4.7,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/universidade-federal-do-rio-grande-do-sul.png",
    description: "Uma das principais universidades federais do país, com forte tradição em pesquisa.",
    infrastructure: ["Campus integrado", "Hospital de Clínicas", "Parque tecnológico"],
    highlights: ["Excelência em engenharia", "Programas de intercâmbio internacional"],
  },
  {
    id: 5,
    name: "Universidade Mackenzie",
    type: "Privada",
    location: "São Paulo, SP",
    region: "Sudeste",
    courses: 134,
    students: 28000,
    rating: 4.5,
    tuition: "R$ 1.900 - R$ 3.500",
    tuitionValue: 2700,
    image: "/images/instituicoes/mackenzie.png",
    description: "Universidade presbiteriana com mais de 150 anos de tradição em educação.",
    infrastructure: ["Campus histórico", "Centro de convenções", "Clínica odontológica"],
    highlights: ["Tradição centenária", "Forte alumni network"],
  },
  {
    id: 6,
    name: "Instituto Federal de Minas Gerais",
    type: "Técnica",
    location: "Belo Horizonte, MG",
    region: "Sudeste",
    courses: 112,
    students: 18000,
    rating: 4.3,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/if-minas-gerais.png",
    description: "Instituto federal com foco em formação técnica e superior em tecnologia.",
    infrastructure: ["Laboratórios industriais", "Fábrica-escola", "Centro de inovação"],
    highlights: ["Cursos técnicos integrados", "Parcerias com indústrias"],
  },
  {
    id: 7,
    name: "Universidade Federal de Minas Gerais",
    type: "Pública",
    location: "Belo Horizonte, MG",
    region: "Sudeste",
    courses: 189,
    students: 52000,
    rating: 4.7,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/universidade-federal-de-minas-gerais.png",
    description: "Uma das mais prestigiadas universidades federais, com excelência em pesquisa e ensino.",
    infrastructure: ["Campus extenso", "Hospital das Clínicas", "Museu de História Natural"],
    highlights: ["Top 3 universidades públicas", "Forte programa de pós-graduação"],
  },
  {
    id: 8,
    name: "Universidade Anhembi Morumbi",
    type: "Privada",
    location: "São Paulo, SP",
    region: "Sudeste",
    courses: 98,
    students: 35000,
    rating: 4.2,
    tuition: "R$ 1.200 - R$ 2.800",
    tuitionValue: 2000,
    image: "/images/instituicoes/universidade-anhembi-morumbi.png",
    description: "Universidade privada focada em inovação e conexão com o mercado de trabalho.",
    infrastructure: ["Campus modernos", "Laboratórios especializados", "Centro de carreiras"],
    highlights: ["Programas internacionais", "Forte empregabilidade"],
  },
  {
    id: 9,
    name: "Universidade Federal da Bahia",
    type: "Pública",
    location: "Salvador, BA",
    region: "Nordeste",
    courses: 167,
    students: 38000,
    rating: 4.6,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/universidade-federal-da-bahia.png",
    description: "Primeira universidade do Brasil, com rica tradição cultural e acadêmica.",
    infrastructure: ["Campus histórico", "Teatro Castro Alves", "Museu de Arte"],
    highlights: ["Primeira universidade brasileira", "Forte tradição cultural"],
  },
  {
    id: 10,
    name: "Centro Universitário FEI",
    type: "Privada",
    location: "São Bernardo do Campo, SP",
    region: "Sudeste",
    courses: 45,
    students: 8500,
    rating: 4.4,
    tuition: "R$ 2.500 - R$ 4.000",
    tuitionValue: 3250,
    image: "/images/instituicoes/centro-universitario-fei.png",
    description: "Centro universitário especializado em engenharia e tecnologia.",
    infrastructure: ["Laboratórios de engenharia", "Centro de pesquisa", "Incubadora tecnológica"],
    highlights: ["Excelência em engenharia", "Parcerias com indústrias"],
  },
  {
    id: 11,
    name: "Universidade Federal do Ceará",
    type: "Pública",
    location: "Fortaleza, CE",
    region: "Nordeste",
    courses: 145,
    students: 41000,
    rating: 4.5,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/universidade-do-ceara.png",
    description: "Principal universidade do Ceará, com forte atuação em pesquisa e extensão.",
    infrastructure: ["Campus múltiplos", "Hospital Universitário", "Centro de tecnologia"],
    highlights: ["Líder no Nordeste", "Programas de inovação"],
  },
  {
    id: 12,
    name: "Universidade Positivo",
    type: "Privada",
    location: "Curitiba, PR",
    region: "Sul",
    courses: 87,
    students: 22000,
    rating: 4.3,
    tuition: "R$ 1.800 - R$ 3.200",
    tuitionValue: 2500,
    image: "/images/instituicoes/universidade-positivo.png",
    description: "Universidade privada com foco em inovação e empreendedorismo.",
    infrastructure: ["Campus tecnológico", "Laboratórios modernos", "Centro de inovação"],
    highlights: ["Foco em tecnologia", "Programas de empreendedorismo"],
  },
  {
    id: 13,
    name: "Instituto Federal do Amazonas",
    type: "Técnica",
    location: "Manaus, AM",
    region: "Norte",
    courses: 76,
    students: 12000,
    rating: 4.2,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/if-amazonas.png",
    description: "Instituto federal com foco em desenvolvimento sustentável da Amazônia.",
    infrastructure: ["Laboratórios ambientais", "Centro de pesquisa", "Biblioteca especializada"],
    highlights: ["Foco em sustentabilidade", "Pesquisa amazônica"],
  },
  {
    id: 14,
    name: "Universidade Federal de Santa Catarina",
    type: "Pública",
    location: "Florianópolis, SC",
    region: "Sul",
    courses: 178,
    students: 45000,
    rating: 4.8,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/universidade-federal-de-santa-catarina.png",
    description: "Universidade federal de excelência, reconhecida pela qualidade de ensino.",
    infrastructure: ["Campus ilha", "Hospital Universitário", "Parque tecnológico"],
    highlights: ["Top 5 universidades públicas", "Excelência em pesquisa"],
  },
  {
    id: 15,
    name: "Universidade Cruzeiro do Sul",
    type: "Privada",
    location: "São Paulo, SP",
    region: "Sudeste",
    courses: 156,
    students: 180000,
    rating: 4.1,
    tuition: "R$ 800 - R$ 2.200",
    tuitionValue: 1500,
    image: "/images/instituicoes/universidade-cruzeiro-do-sul.png",
    description: "Grande universidade privada com foco em acessibilidade e qualidade.",
    infrastructure: ["Múltiplos campi", "Laboratórios", "Biblioteca digital"],
    highlights: ["Ensino acessível", "Grande rede de campi"],
  },
  {
    id: 16,
    name: "Universidade Federal de Goiás",
    type: "Pública",
    location: "Goiânia, GO",
    region: "Centro-Oeste",
    courses: 134,
    students: 35000,
    rating: 4.4,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/universidade-federal-de-goias.png",
    description: "Principal universidade federal do Centro-Oeste brasileiro.",
    infrastructure: ["Campus integrado", "Hospital das Clínicas", "Fazenda experimental"],
    highlights: ["Líder no Centro-Oeste", "Forte agronegócio"],
  },
  {
    id: 17,
    name: "Faculdade de Tecnologia de São Paulo",
    type: "Técnica",
    location: "São Paulo, SP",
    region: "Sudeste",
    courses: 67,
    students: 25000,
    rating: 4.5,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/fatec-sp.png",
    description: "Instituição pública especializada em cursos superiores de tecnologia.",
    infrastructure: ["Laboratórios especializados", "Centro de inovação", "Parcerias industriais"],
    highlights: ["Excelência tecnológica", "Alta empregabilidade"],
  },
  {
    id: 18,
    name: "Universidade Federal do Pará",
    type: "Pública",
    location: "Belém, PA",
    region: "Norte",
    courses: 123,
    students: 48000,
    rating: 4.3,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/universidade-federal-do-para.png",
    description: "Principal universidade da região Norte, com foco em desenvolvimento regional.",
    infrastructure: ["Campus extenso", "Hospital Universitário", "Museu Paraense"],
    highlights: ["Líder na região Norte", "Pesquisa amazônica"],
  },
  {
    id: 19,
    name: "Universidade Comunitária da Região de Chapecó",
    type: "Comunitária",
    location: "Chapecó, SC",
    region: "Sul",
    courses: 89,
    students: 12000,
    rating: 4.2,
    tuition: "R$ 900 - R$ 1.800",
    tuitionValue: 1350,
    image: "/images/instituicoes/unochapeco.png",
    description: "Universidade comunitária com forte atuação regional e social.",
    infrastructure: ["Campus comunitário", "Hospital Regional", "Centro de pesquisa"],
    highlights: ["Modelo comunitário", "Desenvolvimento regional"],
  },
  {
    id: 20,
    name: "Instituto Federal de Educação do Rio Grande do Norte",
    type: "Técnica",
    location: "Natal, RN",
    region: "Nordeste",
    courses: 95,
    students: 16000,
    rating: 4.1,
    tuition: "Gratuita",
    tuitionValue: 0,
    image: "/images/instituicoes/if-rio-grande-do-norte.png",
    description: "Instituto federal com foco em educação técnica e desenvolvimento do Nordeste.",
    infrastructure: ["Laboratórios técnicos", "Centro de pesquisa", "Biblioteca especializada"],
    highlights: ["Educação técnica gratuita", "Desenvolvimento regional"],
  },
]

const filterOptions = {
  types: ["Pública", "Privada", "Técnica", "Comunitária"],
  regions: ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"],
  tuitionRanges: [
    { value: "free", label: "Gratuita" },
    { value: "low", label: "Até R$ 1.000" },
    { value: "medium", label: "R$ 1.000 - R$ 3.000" },
    { value: "high", label: "R$ 3.000 - R$ 5.000" },
    { value: "premium", label: "Acima de R$ 5.000" },
  ],
  courseCounts: [
    { value: "small", label: "Até 50 cursos" },
    { value: "medium", label: "50 - 150 cursos" },
    { value: "large", label: "Mais de 150 cursos" },
  ],
  studentCounts: [
    { value: "small", label: "Até 10.000" },
    { value: "medium", label: "10.000 - 50.000" },
    { value: "large", label: "Mais de 50.000" },
  ],
}

export default function InstitutionsPage() {
  const searchParams = useSearchParams()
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
  const [selectedInstitution, setSelectedInstitution] = useState<(typeof institutions)[0] | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  useEffect(() => {
    const searchQuery = searchParams.get("search")
    if (searchQuery && searchQuery !== filterState.search) {
      setFilterState((prev) => ({ ...prev, search: searchQuery }))
    }
  }, [searchParams]) // Remove filterState.search from dependencies to prevent loop

  const filteredInstitutions = useMemo(() => {
    return institutions.filter((institution) => {
      // Search filter
      if (filterState.search && !institution.name.toLowerCase().includes(filterState.search.toLowerCase())) {
        return false
      }

      // Type filter
      if (filterState.types.length > 0 && !filterState.types.includes(institution.type)) {
        return false
      }

      // Region filter
      if (filterState.regions.length > 0 && !filterState.regions.includes(institution.region)) {
        return false
      }

      // Rating filter
      if (filterState.rating[0] > 0 && institution.rating < filterState.rating[0]) {
        return false
      }

      // Tuition range filter
      if (filterState.tuitionRange) {
        const tuitionValue = institution.tuitionValue || 0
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

      // Course count filter
      if (filterState.courseCount) {
        switch (filterState.courseCount) {
          case "small":
            if (institution.courses > 50) return false
            break
          case "medium":
            if (institution.courses < 50 || institution.courses > 150) return false
            break
          case "large":
            if (institution.courses < 150) return false
            break
        }
      }

      // Student count filter
      if (filterState.studentCount) {
        switch (filterState.studentCount) {
          case "small":
            if (institution.students > 10000) return false
            break
          case "medium":
            if (institution.students < 10000 || institution.students > 50000) return false
            break
          case "large":
            if (institution.students < 50000) return false
            break
        }
      }

      return true
    })
  }, [filterState]) // Keep only filterState as dependency

  const sortedInstitutions = useMemo(() => {
    const sorted = [...filteredInstitutions]
    switch (sortBy) {
      case "name":
        return sorted.sort((a, b) => a.name.localeCompare(b.name))
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating)
      case "students":
        return sorted.sort((a, b) => b.students - a.students)
      case "courses":
        return sorted.sort((a, b) => b.courses - a.courses)
      default:
        return sorted
    }
  }, [filteredInstitutions, sortBy])

  const paginatedInstitutions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return sortedInstitutions.slice(startIndex, endIndex)
  }, [sortedInstitutions, currentPage])

  const totalPages = Math.ceil(sortedInstitutions.length / itemsPerPage)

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

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilterState(newFilters)
  }, [])

  const handleApplyFilters = useCallback(() => {
    // Filters are applied automatically through useMemo
    console.log("Filters applied:", filterState)
  }, [filterState])

  const handleClearFilters = useCallback(() => {
    setFilterState({
      search: "",
      types: [],
      regions: [],
      tuitionRange: "",
      courseCount: "",
      rating: [0],
      studentCount: "",
    })
    setCurrentPage(1)
  }, [])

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
      {/* Fixed header navigation */}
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
                className="text-primary-foreground hover:text-primary-foreground transition-colors cursor-pointer font-medium"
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Instituições de Ensino Superior</h1>
          <p className="text-muted-foreground">
            Explore e compare universidades, faculdades e institutos de todo o Brasil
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
              filterOptions={filterOptions}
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
                  Mostrando <span className="font-medium text-foreground">{paginatedInstitutions.length}</span> de{" "}
                  <span className="font-medium text-foreground">{sortedInstitutions.length}</span> instituições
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
                    <SelectItem value="rating">Melhor avaliadas</SelectItem>
                    <SelectItem value="students">Mais estudantes</SelectItem>
                    <SelectItem value="courses">Mais cursos</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex border border-border rounded-md">
                  <Button variant="ghost" size="sm" className="rounded-r-none">
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="rounded-l-none border-l">
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Institution Cards */}
            <div className="grid gap-6">
              {paginatedInstitutions.length > 0 ? (
                paginatedInstitutions.map((institution) => (
                  <Card key={institution.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-80 aspect-video md:aspect-square">
                        <img
                          src={institution.image || "/placeholder.svg"}
                          alt={institution.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{institution.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                              <Badge variant="outline">{institution.type}</Badge>
                              <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-1" />
                                {institution.location}
                              </div>
                              <div className="flex items-center">
                                <Users className="h-4 w-4 mr-1" />
                                {institution.students.toLocaleString()} estudantes
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="text-sm font-medium ml-1">{institution.rating}</span>
                              </div>
                              <span className="text-sm text-muted-foreground">•</span>
                              <span className="text-sm text-muted-foreground">{institution.courses} cursos</span>
                              <span className="text-sm text-muted-foreground">•</span>
                              <span className="text-sm font-medium text-primary">{institution.tuition}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{institution.description}</p>

                        <div className="mb-4">
                          <h4 className="text-sm font-medium mb-2">Destaques:</h4>
                          <div className="flex flex-wrap gap-2">
                            {institution.highlights.map((highlight, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="mb-4">
                          <h4 className="text-sm font-medium mb-2">Infraestrutura:</h4>
                          <div className="flex flex-wrap gap-2">
                            {institution.infrastructure.map((item, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <Button className="flex-1 cursor-pointer" onClick={() => setSelectedInstitution(institution)}>
                            Ver Detalhes
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Nenhuma instituição encontrada com os filtros aplicados.</p>
                  <Button variant="outline" onClick={handleClearFilters} className="mt-4 bg-transparent cursor-pointer">
                    Limpar Filtros
                  </Button>
                </div>
              )}
            </div>

            {/* Pagination */}
            {sortedInstitutions.length > 0 && (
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

      {/* Modal for institution details */}
      <Dialog open={!!selectedInstitution} onOpenChange={() => setSelectedInstitution(null)}>
        <DialogContent className="sm:max-w-lg">
          {selectedInstitution && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedInstitution.name}</DialogTitle>
                <DialogDescription>{selectedInstitution.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="aspect-video w-full">
                  <img
                    src={selectedInstitution.image || "/placeholder.svg"}
                    alt={selectedInstitution.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tipo:</span>
                    <Badge variant="outline">{selectedInstitution.type}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Localização:</span>
                    <span>{selectedInstitution.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estudantes:</span>
                    <span>{selectedInstitution.students.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cursos:</span>
                    <span>{selectedInstitution.courses}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Avaliação:</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{selectedInstitution.rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mensalidade:</span>
                    <span className="font-medium text-primary">{selectedInstitution.tuition}</span>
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
