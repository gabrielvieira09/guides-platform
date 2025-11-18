"use client"

import { useState, useEffect } from "react"
import { Bell, Calendar, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface Deadline {
  id: number
  title: string
  institution: string
  date: string
  type: "registration" | "exam" | "result"
  status: "upcoming" | "today" | "overdue"
  url?: string
}

interface DeadlineTrackerProps {
  deadlines: Deadline[]
}

export function DeadlineTracker({ deadlines }: DeadlineTrackerProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000) // Update every minute

    return () => clearInterval(timer)
  }, [])

  const getDeadlineStatus = (date: string): "upcoming" | "today" | "overdue" => {
    const deadlineDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    deadlineDate.setHours(0, 0, 0, 0)

    if (deadlineDate.getTime() === today.getTime()) return "today"
    if (deadlineDate.getTime() < today.getTime()) return "overdue"
    return "upcoming"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "today":
        return "bg-yellow-500"
      case "overdue":
        return "bg-red-500"
      case "upcoming":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "registration":
        return "Inscrição"
      case "exam":
        return "Prova"
      case "result":
        return "Resultado"
      default:
        return "Evento"
    }
  }

  const getDaysUntil = (date: string) => {
    const deadlineDate = new Date(date)
    const today = new Date()
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const sortedDeadlines = deadlines
    .map((deadline) => ({
      ...deadline,
      status: getDeadlineStatus(deadline.date),
      daysUntil: getDaysUntil(deadline.date),
    }))
    .sort((a, b) => {
      // Sort by status priority (today > upcoming > overdue) then by date
      const statusPriority = { today: 3, upcoming: 2, overdue: 1 }
      if (statusPriority[a.status] !== statusPriority[b.status]) {
        return statusPriority[b.status] - statusPriority[a.status]
      }
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Próximos Prazos
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedDeadlines.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground">
              <Calendar className="h-8 w-8 mx-auto mb-2" />
              <p>Nenhum prazo próximo</p>
            </div>
          ) : (
            sortedDeadlines.map((deadline) => (
              <div
                key={deadline.id}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(deadline.status)}`} />
                  <div>
                    <h4 className="font-medium text-sm">{deadline.title}</h4>
                    <p className="text-xs text-muted-foreground">{deadline.institution}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {getTypeLabel(deadline.type)}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(deadline.date).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    {deadline.status === "today" && (
                      <Badge variant="destructive" className="text-xs">
                        Hoje!
                      </Badge>
                    )}
                    {deadline.status === "upcoming" && deadline.daysUntil > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {deadline.daysUntil} dias
                      </Badge>
                    )}
                    {deadline.status === "overdue" && (
                      <Badge variant="destructive" className="text-xs">
                        Atrasado
                      </Badge>
                    )}
                  </div>
                  {deadline.url && (
                    <Button variant="ghost" size="sm" asChild>
                      <a href={deadline.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
