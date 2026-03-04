'use client'

import { useState, useMemo } from 'react'
import { BarChart3, Target, Zap, Layers } from 'lucide-react'
import { TimelineView } from './TimelineView'
import { InsuranceProfileModal } from './InsuranceProfileModal'
import { FilterPanel } from './FilterPanel'
import { SearchBar } from './SearchBar'
import { mockIntelligenceData } from '@/data/mockData'

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedKrankenkasse, setSelectedKrankenkasse] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedImportance, setSelectedImportance] = useState<string[]>(['high', 'medium']) // Default: Show High & Medium priority
  const [sortBy, setSortBy] = useState<'date' | 'importance'>('importance') // Default: Sort by Importance
  const [selectedInsuranceProfile, setSelectedInsuranceProfile] = useState<string | null>(null)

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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-sm font-medium text-gray-600 mb-2">Gesamt</div>
                <div className="text-4xl font-bold text-ikk-blue">{mockIntelligenceData.length}</div>
              </div>
              <BarChart3 size={32} className="text-blue-400 opacity-60" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-sm font-medium text-gray-600 mb-2">Gefunden</div>
                <div className="text-4xl font-bold text-purple-600">{filteredData.length}</div>
              </div>
              <Target size={32} className="text-purple-400 opacity-60" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-6 border border-yellow-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-sm font-medium text-gray-600 mb-2">Hochprioritäten</div>
                <div className="text-4xl font-bold text-yellow-600">
                  {filteredData.filter((d) => d.importance === 'high').length}
                </div>
              </div>
              <Zap size={32} className="text-yellow-400 opacity-60" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 border border-red-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-sm font-medium text-gray-600 mb-2">Kategorien</div>
                <div className="text-4xl font-bold text-red-600">
                  {new Set(filteredData.flatMap((d) => d.categories)).size}
                </div>
              </div>
              <Layers size={32} className="text-red-400 opacity-60" />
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
      <TimelineView 
        items={filteredData}
        onSelectKrankenkasse={setSelectedInsuranceProfile}
      />

      {/* Insurance Profile Modal */}
      <InsuranceProfileModal
        krankenkasse={selectedInsuranceProfile}
        onClose={() => setSelectedInsuranceProfile(null)}
      />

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
