'use client'

import { useState, useMemo } from 'react'
import { TimelineView } from './TimelineView'
import { FilterPanel } from './FilterPanel'
import { SearchBar } from './SearchBar'
import { mockIntelligenceData } from '@/data/mockData'
import { IntelligenceItem } from '@/types'

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedKrankenkasse, setSelectedKrankenkasse] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedImportance, setSelectedImportance] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<'date' | 'importance'>('date')

  const filteredData = useMemo(() => {
    let filtered = mockIntelligenceData

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    }

    // Krankenkasse filter
    if (selectedKrankenkasse.length > 0) {
      filtered = filtered.filter((item) =>
        selectedKrankenkasse.includes(item.krankenkasse)
      )
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((item) =>
        selectedCategories.some((cat) => item.categories.includes(cat))
      )
    }

    // Importance filter
    if (selectedImportance.length > 0) {
      filtered = filtered.filter((item) =>
        selectedImportance.includes(item.importance)
      )
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else {
        const importanceOrder = { high: 3, medium: 2, low: 1 }
        return (
          importanceOrder[b.importance as keyof typeof importanceOrder] -
          importanceOrder[a.importance as keyof typeof importanceOrder]
        )
      }
    })

    return sorted
  }, [searchQuery, selectedKrankenkasse, selectedCategories, selectedImportance, sortBy])

  const handleClearFilters = () => {
    setSearchQuery('')
    setSelectedKrankenkasse([])
    setSelectedCategories([])
    setSelectedImportance([])
  }

  const activeFilterCount =
    (searchQuery ? 1 : 0) +
    selectedKrankenkasse.length +
    selectedCategories.length +
    selectedImportance.length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Search Bar */}
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* Filters and Stats */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <div className="text-sm font-medium text-gray-600">Gesamt</div>
            <div className="text-3xl font-bold text-ikk-blue">{mockIntelligenceData.length}</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
            <div className="text-sm font-medium text-gray-600">Gefunden</div>
            <div className="text-3xl font-bold text-purple-600">{filteredData.length}</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-100">
            <div className="text-sm font-medium text-gray-600">Hochprioritäten</div>
            <div className="text-3xl font-bold text-green-600">
              {filteredData.filter((d) => d.importance === 'high').length}
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-4 border border-red-100">
            <div className="text-sm font-medium text-gray-600">Kategorien</div>
            <div className="text-3xl font-bold text-red-600">
              {new Set(filteredData.flatMap((d) => d.categories)).size}
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <FilterPanel
          selectedKrankenkasse={selectedKrankenkasse}
          setSelectedKrankenkasse={setSelectedKrankenkasse}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          selectedImportance={selectedImportance}
          setSelectedImportance={setSelectedImportance}
          sortBy={sortBy}
          setSortBy={setSortBy}
          activeFilterCount={activeFilterCount}
          onClearFilters={handleClearFilters}
        />
      </div>

      {/* Timeline View */}
      <TimelineView items={filteredData} />

      {/* Empty State */}
      {filteredData.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="text-gray-400 mb-4 text-4xl">📭</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Keine Ergebnisse</h3>
          <p className="text-gray-600 mb-6">
            Keine Einträge entsprechen Ihren Filterkriterien.
          </p>
          <button
            onClick={handleClearFilters}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-ikk-blue text-white hover:bg-blue-900 transition-smooth"
          >
            Filter zurücksetzen
          </button>
        </div>
      )}
    </div>
  )
}
