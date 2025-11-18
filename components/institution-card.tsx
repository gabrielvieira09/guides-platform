import { MapPin, Users, Star } from "lucide-react"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface InstitutionCardProps {
  institution: {
    id: number
    name: string
    type: string
    location: string
    courses: number
    students: number
    rating: number
    tuition: string
    image: string
    description: string
    highlights: string[]
  }
  compact?: boolean
}

export function InstitutionCard({ institution, compact = false }: InstitutionCardProps) {
  if (compact) {
    return (
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-video bg-muted">
          <img
            src={institution.image || "/placeholder.svg"}
            alt={institution.name}
            className="w-full h-full object-cover"
          />
        </div>
        <CardHeader className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-base line-clamp-2 mb-2">{institution.name}</h3>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-xs">
                  {institution.type}
                </Badge>
                <div className="flex items-center text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3 mr-1" />
                  {institution.location}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center">
                  <Star className="h-3 w-3 text-yellow-500 fill-current mr-1" />
                  {institution.rating}
                </div>
                <span>{institution.courses} cursos</span>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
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

          <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-3">{institution.description}</p>

          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {institution.highlights.slice(0, 3).map((highlight, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {highlight}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1">Ver Detalhes</Button>
            <Button variant="outline">Comparar</Button>
            <Button variant="outline">Salvar</Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
