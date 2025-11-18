"use client"

import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { FilterState } from "./advanced-filter"

interface ActiveFiltersProps {
  filterState: FilterState
  onRemoveFilter: (key: keyof FilterState, value?: string) => void
  onClearAll: () => void
}

export function ActiveFilters({ filterState, onRemoveFilter, onClearAll }: ActiveFiltersProps) {
  const activeFilters: { key: keyof FilterState; label: string; value?: string }[] = []

  // Search filter
  if (filterState.search) {
    activeFilters.push({ key: "search", label: `Busca: "${filterState.search}"` })
  }

  // Type filters
  filterState.types.forEach((type) => {
    activeFilters.push({ key: "types", label: `Tipo: ${type}`, value: type })
  })

  // Region filters
  filterState.regions.forEach((region) => {
    activeFilters.push({ key: "regions", label: `Região: ${region}`, value: region })
  })

  // Tuition range filter
  if (filterState.tuitionRange) {
    const tuitionLabels: Record<string, string> = {
      free: "Gratuita",
      low: "Até R$ 1.000",
      medium: "R$ 1.000 - R$ 3.000",
      high: "R$ 3.000 - R$ 5.000",
      premium: "Acima de R$ 5.000",
    }
    activeFilters.push({
      key: "tuitionRange",
      label: `Mensalidade: ${tuitionLabels[filterState.tuitionRange]}`,
    })
  }

  // Course count filter
  if (filterState.courseCount) {
    const courseLabels: Record<string, string> = {
      small: "Até 50 cursos",
      medium: "50 - 150 cursos",
      large: "Mais de 150 cursos",
    }
    activeFilters.push({
      key: "courseCount",
      label: `Cursos: ${courseLabels[filterState.courseCount]}`,
    })
  }

  // Student count filter
  if (filterState.studentCount) {
    const studentLabels: Record<string, string> = {
      small: "Até 10.000",
      medium: "10.000 - 50.000",
      large: "Mais de 50.000",
    }
    activeFilters.push({
      key: "studentCount",
      label: `Estudantes: ${studentLabels[filterState.studentCount]}`,
    })
  }

  // Rating filter
  if (filterState.rating[0] > 0) {
    activeFilters.push({
      key: "rating",
      label: `Avaliação: ${filterState.rating[0].toFixed(1)}+`,
    })
  }

  if (activeFilters.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2 p-4 bg-muted/30 rounded-lg">
      <span className="text-sm font-medium text-muted-foreground">Filtros ativos:</span>
      {activeFilters.map((filter, index) => (
        <Badge key={index} variant="secondary" className="flex items-center gap-1">
          {filter.label}
          <Button
            variant="ghost"
            size="sm"
            className="h-4 w-4 p-0 hover:bg-transparent"
            onClick={() => onRemoveFilter(filter.key, filter.value)}
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      ))}
      <Button variant="ghost" size="sm" onClick={onClearAll} className="text-xs">
        Limpar todos
      </Button>
    </div>
  )
}
