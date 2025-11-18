import { Clock, MapPin, Star, GraduationCap } from "lucide-react"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface CourseCardProps {
  course: {
    id: number
    name: string
    area: string
    institution: string
    duration: string
    modality: string
    location: string
    rating: number
    students: number
    tuition: string
    description: string
    subjects: string[]
    careerPaths: string[]
    marketDemand: string
    averageSalary: string
    image: string
  }
  compact?: boolean
}

export function CourseCard({ course, compact = false }: CourseCardProps) {
  if (compact) {
    return (
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-video bg-muted">
          <img src={course.image || "/placeholder.svg"} alt={course.name} className="w-full h-full object-cover" />
        </div>
        <CardHeader className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-base line-clamp-2 mb-2">{course.name}</h3>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-xs">
                  {course.area}
                </Badge>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="h-3 w-3 mr-1" />
                  {course.duration}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center">
                  <Star className="h-3 w-3 text-yellow-500 fill-current mr-1" />
                  {course.rating}
                </div>
                <Badge variant="secondary" className="text-xs">
                  {course.modality}
                </Badge>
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
          <img src={course.image || "/placeholder.svg"} alt={course.name} className="w-full h-full object-cover" />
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

          <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-3">{course.description}</p>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Principais Matérias:</h4>
              <div className="flex flex-wrap gap-1">
                {course.subjects.slice(0, 3).map((subject, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {subject}
                  </Badge>
                ))}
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
              </div>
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
