'use client'

import { ChevronDown, X } from 'lucide-react'
import { useState } from 'react'

interface FilterPanelProps {
  selectedKrankenkasse: string[]
  setSelectedKrankenkasse: (value: string[]) => void
  selectedCategories: string[]
  setSelectedCategories: (value: string[]) => void
  selectedImportance: string[]
  setSelectedImportance: (value: string[]) => void
  sortBy: 'date' | 'importance'
  setSortBy: (value: 'date' | 'importance') => void
  activeFilterCount: number
  onClearFilters: () => void
}

const KRANKENKASSEN = [
  'IKK Südwest',
  'TK',
  'AOK',
  'DAK',
  'Barmer',
  'Techniker',
]

const CATEGORIES = [
  'Tarife',
  'Leistungen',
  'Marketing',
  'Regulatorik',
  'Technologie',
  'Strategische Partnerschaften',
  'Preisgestaltung',
]

const IMPORTANCE_LEVELS = [
  { value: 'high', label: 'Hoch' },
  { value: 'medium', label: 'Mittel' },
  { value: 'low', label: 'Niedrig' },
]

export function FilterPanel({
  selectedKrankenkasse,
  setSelectedKrankenkasse,
  selectedCategories,
  setSelectedCategories,
  selectedImportance,
  setSelectedImportance,
  sortBy,
  setSortBy,
  activeFilterCount,
  onClearFilters,
}: FilterPanelProps) {
  const [expandedFilters, setExpandedFilters] = useState<Record<string, boolean>>({
    krankenkasse: true,
    categories: true,
    importance: true,
  })

  const toggleFilter = (filterName: string) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }))
  }

  const toggleKrankenkasse = (value: string) => {
    setSelectedKrankenkasse(
      selectedKrankenkasse.includes(value)
        ? selectedKrankenkasse.filter((k) => k !== value)
        : [...selectedKrankenkasse, value]
    )
  }

  const toggleCategory = (value: string) => {
    setSelectedCategories(
      selectedCategories.includes(value)
        ? selectedCategories.filter((c) => c !== value)
        : [...selectedCategories, value]
    )
  }

  const toggleImportance = (value: string) => {
    setSelectedImportance(
      selectedImportance.includes(value)
        ? selectedImportance.filter((i) => i !== value)
        : [...selectedImportance, value]
    )
  }

  return (
    <div className="space-y-4">
      {/* Filter Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">Filter</h3>
          {activeFilterCount > 0 && (
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-ikk-blue text-white text-xs font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
          <div>
            <label className="text-sm font-medium text-gray-700 mr-2">Sortieren:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'importance')}
              className="px-3 py-1.5 rounded border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-ikk-blue"
            >
              <option value="date">Nach Datum</option>
              <option value="importance">Nach Priorität</option>
            </select>
          </div>
          {activeFilterCount > 0 && (
            <button
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-smooth"
            >
              <X size={16} />
              Filter löschen
            </button>
          )}
        </div>
      </div>

      {/* Filter Groups */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Krankenkassen */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => toggleFilter('krankenkasse')}
            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-smooth font-medium text-gray-900"
          >
            Krankenkasse
            <ChevronDown
              size={18}
              className={`transition-transform ${expandedFilters.krankenkasse ? 'rotate-180' : ''}`}
            />
          </button>
          {expandedFilters.krankenkasse && (
            <div className="border-t border-gray-200 p-3 space-y-2">
              {KRANKENKASSEN.map((krankenkasse) => (
                <label key={krankenkasse} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedKrankenkasse.includes(krankenkasse)}
                    onChange={() => toggleKrankenkasse(krankenkasse)}
                    className="w-4 h-4 rounded border-gray-300 text-ikk-blue focus:ring-ikk-blue"
                  />
                  <span className="text-sm text-gray-700">{krankenkasse}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => toggleFilter('categories')}
            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-smooth font-medium text-gray-900"
          >
            Kategorien
            <ChevronDown
              size={18}
              className={`transition-transform ${expandedFilters.categories ? 'rotate-180' : ''}`}
            />
          </button>
          {expandedFilters.categories && (
            <div className="border-t border-gray-200 p-3 space-y-2">
              {CATEGORIES.map((category) => (
                <label key={category} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                    className="w-4 h-4 rounded border-gray-300 text-ikk-blue focus:ring-ikk-blue"
                  />
                  <span className="text-sm text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Importance */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => toggleFilter('importance')}
            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-smooth font-medium text-gray-900"
          >
            Priorität
            <ChevronDown
              size={18}
              className={`transition-transform ${expandedFilters.importance ? 'rotate-180' : ''}`}
            />
          </button>
          {expandedFilters.importance && (
            <div className="border-t border-gray-200 p-3 space-y-2">
              {IMPORTANCE_LEVELS.map((level) => (
                <label key={level.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedImportance.includes(level.value)}
                    onChange={() => toggleImportance(level.value)}
                    className="w-4 h-4 rounded border-gray-300 text-ikk-blue focus:ring-ikk-blue"
                  />
                  <span className="text-sm text-gray-700">{level.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
