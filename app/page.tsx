"use client"

import type React from "react"

import { useState } from "react"
import { Search, GraduationCap, BookOpen, Calendar, Users, MapPin, Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-provider"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Redirect to institutions page with search query
      router.push(`/institutions?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const clearSearch = () => {
    setSearchQuery("")
    // Redirect to institutions page without search query to show all institutions
    router.push("/institutions")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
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
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors cursor-pointer"
              >
                Guias
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Encontre seu caminho para o<span className="text-primary"> ensino superior</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Descubra instituições, compare cursos e acompanhe processos seletivos. Tudo em um só lugar para facilitar
            sua jornada acadêmica.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-12">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Busque por instituições do seu interesse"
                  className="pl-10 pr-10 h-12 text-base"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                {searchQuery && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 cursor-pointer"
                    onClick={clearSearch}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <Button size="lg" className="h-12 px-8 cursor-pointer" onClick={handleSearch}>
                Buscar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Explore nossas principais categorias</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Instituições de Ensino</CardTitle>
                <CardDescription>Explore universidades públicas, privadas e técnicas de todo o país</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Públicas</Badge>
                  <Badge variant="secondary">Privadas</Badge>
                  <Badge variant="secondary">Técnicas</Badge>
                </div>
                <Link href="/institutions">
                  <Button variant="outline" className="w-full bg-transparent cursor-pointer">
                    Ver Instituições
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Cursos Disponíveis</CardTitle>
                <CardDescription>Descubra cursos por área de interesse e modalidade de ensino</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Presencial</Badge>
                  <Badge variant="secondary">EAD</Badge>
                  <Badge variant="secondary">Híbrido</Badge>
                </div>
                <Link href="/courses">
                  <Button variant="outline" className="w-full bg-transparent cursor-pointer">
                    Explorar Cursos
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Processos Seletivos</CardTitle>
                <CardDescription>Acompanhe vestibulares, ENEM e outros processos de admissão</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Vestibulares</Badge>
                  <Badge variant="secondary">ENEM</Badge>
                  <Badge variant="secondary">SISU</Badge>
                </div>
                <Link href="/processes">
                  <Button variant="outline" className="w-full bg-transparent cursor-pointer">
                    Ver Processos
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Institutions */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-foreground">Instituições em Destaque</h2>
            <Link href="/institutions">
              <Button variant="outline">Ver Todas</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Universidade de São Paulo",
                type: "Pública",
                location: "São Paulo, SP",
                courses: "200+ cursos",
                image: "/images/usp-logo-azul.jpg"
              },
              {
                name: "Pontifícia Universidade Católica",
                type: "Privada",
                location: "Rio de Janeiro, RJ",
                courses: "150+ cursos",
                image: "/images/puc-rio.webp"
              },
              {
                name: "Instituto Federal de São Paulo",
                type: "Pública",
                location: "Barretos, SP",
                courses: "5+ cursos",
                image: "/images/IFSP-sao-paulo-logo.png"
              },
            ].map((institution, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-video bg-muted">
                  <img src={institution.image || "/placeholder.svg"} alt={institution.name} className="w-full h-88" />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{institution.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline">{institution.type}</Badge>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1" />
                          {institution.location}
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="mt-2">{institution.courses} disponíveis</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-foreground">Ferramentas para sua jornada</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Filter className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-lg">Filtros Personalizados</h3>
                  <p className="text-muted-foreground">
                    Encontre exatamente o que procura com nossos filtros avançados
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-lg">Alertas de Prazos</h3>
                  <p className="text-muted-foreground">Nunca perca uma data importante de inscrição ou vestibular</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">GUIDES</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Sua plataforma completa para orientação no ensino superior.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Explorar</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/institutions" className="hover:text-foreground transition-colors cursor-pointer">
                    Instituições
                  </Link>
                </li>
                <li>
                  <Link href="/courses" className="hover:text-foreground transition-colors cursor-pointer">
                    Cursos
                  </Link>
                </li>
                <li>
                  <Link href="/processes" className="hover:text-foreground transition-colors cursor-pointer">
                    Processos Seletivos
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Recursos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/guides" className="hover:text-foreground transition-colors cursor-pointer">
                    Guias de Estudo
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="hover:text-foreground transition-colors cursor-pointer">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="hover:text-foreground transition-colors cursor-pointer">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors cursor-pointer">
                    Contato
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors cursor-pointer">
                    Política de Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors cursor-pointer">
                    Termos de Uso
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 GUIDES. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
