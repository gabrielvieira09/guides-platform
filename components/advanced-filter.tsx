"use client"

import { useState, useCallback } from "react"
import { Search, X, Filter, RotateCcw, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export interface FilterState {
  search: string
  types: string[]
  regions: string[]
  tuitionRange: string
  courseCount: string
  rating: number[]
  studentCount: string
}

interface AdvancedFilterProps {
  filterState: FilterState
  onFilterChange: (filters: FilterState) => void
  onApplyFilters: () => void
  onClearFilters: () => void
  filterOptions: {
    types: string[]
    regions: string[]
    tuitionRanges: { value: string; label: string }[]
    courseCounts: { value: string; label: string }[]
    studentCounts: { value: string; label: string }[]
  }
  activeFiltersCount: number
}

export function AdvancedFilter({
  filterState,
  onFilterChange,
  onApplyFilters,
  onClearFilters,
  filterOptions,
  activeFiltersCount,
}: AdvancedFilterProps) {
  const [savedFilters, setSavedFilters] = useState<{ name: string; filters: FilterState }[]>([])

  const updateFilter = useCallback(
    (key: keyof FilterState, value: any) => {
      onFilterChange({ ...filterState, [key]: value })
    },
    [filterState, onFilterChange],
  )

  const toggleArrayFilter = useCallback(
    (key: "types" | "regions", value: string) => {
      const currentArray = filterState[key]
      const newArray = currentArray.includes(value)
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value]
      updateFilter(key, newArray)
    },
    [filterState, updateFilter],
  )

  const saveCurrentFilters = () => {
    const name = `Filtro ${savedFilters.length + 1}`
    setSavedFilters((prev) => [...prev, { name, filters: filterState }])
  }

  const loadSavedFilter = (filters: FilterState) => {
    onFilterChange(filters)
  }

  const deleteSavedFilter = (index: number) => {
    setSavedFilters((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros Avançados
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={saveCurrentFilters}>
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Buscar</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Nome da instituição ou curso..."
              className="pl-10"
              value={filterState.search}
              onChange={(e) => updateFilter("search", e.target.value)}
            />
            {filterState.search && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                onClick={() => updateFilter("search", "")}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
        </div>

        <Separator />

        {/* Types */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Tipo</Label>
          <div className="space-y-2">
            {filterOptions.types.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={type}
                  checked={filterState.types.includes(type)}
                  onCheckedChange={() => toggleArrayFilter("types", type)}
                />
                <Label htmlFor={type} className="text-sm">
                  {type}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Regions */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Região</Label>
          <div className="space-y-2">
            {filterOptions.regions.map((region) => (
              <div key={region} className="flex items-center space-x-2">
                <Checkbox
                  id={region}
                  checked={filterState.regions.includes(region)}
                  onCheckedChange={() => toggleArrayFilter("regions", region)}
                />
                <Label htmlFor={region} className="text-sm">
                  {region}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Rating Range */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Avaliação Mínima: {filterState.rating[0].toFixed(1)}</Label>
          <Slider
            value={filterState.rating}
            onValueChange={(value) => updateFilter("rating", value)}
            max={5}
            min={0}
            step={0.1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>0.0</span>
            <span>5.0</span>
          </div>
        </div>

        <Separator />

        {/* Tuition Range */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Faixa de Mensalidade</Label>
          <Select value={filterState.tuitionRange} onValueChange={(value) => updateFilter("tuitionRange", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a faixa" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {filterOptions.tuitionRanges.map((range) => (
                <SelectItem key={range.value} value={range.value}>
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Course Count */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Número de Cursos</Label>
          <Select value={filterState.courseCount} onValueChange={(value) => updateFilter("courseCount", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Quantidade de cursos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              {filterOptions.courseCounts.map((count) => (
                <SelectItem key={count.value} value={count.value}>
                  {count.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Student Count */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Número de Estudantes</Label>
          <Select value={filterState.studentCount} onValueChange={(value) => updateFilter("studentCount", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Quantidade de estudantes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              {filterOptions.studentCounts.map((count) => (
                <SelectItem key={count.value} value={count.value}>
                  {count.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Saved Filters */}
        {savedFilters.length > 0 && (
          <>
            <Separator />
            <div>
              <Label className="text-sm font-medium mb-3 block">Filtros Salvos</Label>
              <div className="space-y-2">
                {savedFilters.map((saved, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                    <span className="text-sm">{saved.name}</span>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => loadSavedFilter(saved.filters)}
                        className="h-6 px-2 text-xs"
                      >
                        Aplicar
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteSavedFilter(index)}
                        className="h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex gap-2">
          <Button onClick={onApplyFilters} className="flex-1">
            Aplicar Filtros
          </Button>
          <Button variant="outline" onClick={onClearFilters}>
            Limpar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
