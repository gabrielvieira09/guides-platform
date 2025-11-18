"use client"

import { useState } from "react"
import { User, Settings, Heart, Calendar, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function ProfilePage() {
  const [profileData, setProfileData] = useState({
    firstName: "João",
    lastName: "Silva",
    email: "joao.silva@email.com",
    userType: "student",
    phone: "(11) 99999-9999",
    city: "São Paulo",
    state: "SP",
  })

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    processDeadlines: true,
    newCourses: true,
    institutionUpdates: false,
  })

  const savedInstitutions = [
    { id: 1, name: "Universidade de São Paulo", type: "Pública" },
    { id: 2, name: "Pontifícia Universidade Católica", type: "Privada" },
  ]

  const savedCourses = [
    { id: 1, name: "Engenharia de Software", institution: "USP" },
    { id: 2, name: "Medicina", institution: "UFRJ" },
  ]

  const upcomingDeadlines = [
    { id: 1, title: "Inscrições FUVEST 2024", date: "15/08/2024", institution: "USP" },
    { id: 2, title: "ENEM 2024", date: "27/05/2024", institution: "MEC" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/60 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
              <span className="text-xl font-bold text-primary-foreground">GUIDES</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/institutions"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
              >
                Instituições
              </Link>
              <Link
                href="/courses"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
              >
                Cursos
              </Link>
              <Link
                href="/processes"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
              >
                Processos Seletivos
              </Link>
              <Link
                href="/guides"
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
              >
                Guias
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                Sair
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {profileData.firstName} {profileData.lastName}
              </h1>
              <p className="text-muted-foreground">{profileData.email}</p>
              <Badge variant="secondary" className="mt-1">
                {profileData.userType === "student" ? "Estudante" : "Outro"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Perfil
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Salvos
            </TabsTrigger>
            <TabsTrigger value="deadlines" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Prazos
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configurações
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Informações Pessoais</CardTitle>
                <CardDescription>Atualize suas informações de perfil</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nome</Label>
                    <Input
                      id="firstName"
                      value={profileData.firstName}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, firstName: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Sobrenome</Label>
                    <Input
                      id="lastName"
                      value={profileData.lastName}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, lastName: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      value={profileData.city}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, city: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">Estado</Label>
                    <Select
                      value={profileData.state}
                      onValueChange={(value) => setProfileData((prev) => ({ ...prev, state: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="SP">São Paulo</SelectItem>
                        <SelectItem value="RJ">Rio de Janeiro</SelectItem>
                        <SelectItem value="MG">Minas Gerais</SelectItem>
                        <SelectItem value="RS">Rio Grande do Sul</SelectItem>
                        <SelectItem value="PR">Paraná</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button>Salvar Alterações</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Saved Tab */}
          <TabsContent value="saved" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Instituições Salvas</CardTitle>
                <CardDescription>Suas instituições de interesse</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {savedInstitutions.map((institution) => (
                    <div
                      key={institution.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium">{institution.name}</h4>
                        <Badge variant="outline" className="mt-1">
                          {institution.type}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm">
                        Remover
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cursos Salvos</CardTitle>
                <CardDescription>Seus cursos de interesse</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {savedCourses.map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium">{course.name}</h4>
                        <p className="text-sm text-muted-foreground">{course.institution}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        Remover
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deadlines Tab */}
          <TabsContent value="deadlines">
            <Card>
              <CardHeader>
                <CardTitle>Próximos Prazos</CardTitle>
                <CardDescription>Acompanhe datas importantes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingDeadlines.map((deadline) => (
                    <div
                      key={deadline.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{deadline.title}</h4>
                          <p className="text-sm text-muted-foreground">{deadline.institution}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{deadline.date}</p>
                        <Button variant="outline" size="sm" className="mt-1 bg-transparent">
                          Lembrar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Notificações</CardTitle>
                <CardDescription>Configure como você quer receber atualizações</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="emailAlerts">Alertas por e-mail</Label>
                    <p className="text-sm text-muted-foreground">Receba notificações importantes por e-mail</p>
                  </div>
                  <Switch
                    id="emailAlerts"
                    checked={notifications.emailAlerts}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, emailAlerts: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="smsAlerts">Alertas por SMS</Label>
                    <p className="text-sm text-muted-foreground">Receba lembretes urgentes por SMS</p>
                  </div>
                  <Switch
                    id="smsAlerts"
                    checked={notifications.smsAlerts}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, smsAlerts: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="processDeadlines">Prazos de processos seletivos</Label>
                    <p className="text-sm text-muted-foreground">Lembretes sobre datas de inscrição</p>
                  </div>
                  <Switch
                    id="processDeadlines"
                    checked={notifications.processDeadlines}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, processDeadlines: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="newCourses">Novos cursos</Label>
                    <p className="text-sm text-muted-foreground">Notificações sobre novos cursos disponíveis</p>
                  </div>
                  <Switch
                    id="newCourses"
                    checked={notifications.newCourses}
                    onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, newCourses: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="institutionUpdates">Atualizações de instituições</Label>
                    <p className="text-sm text-muted-foreground">Novidades das suas instituições salvas</p>
                  </div>
                  <Switch
                    id="institutionUpdates"
                    checked={notifications.institutionUpdates}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, institutionUpdates: checked }))
                    }
                  />
                </div>

                <Button>Salvar Preferências</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
