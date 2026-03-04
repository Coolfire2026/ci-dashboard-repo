'use client'

import { Calendar, ExternalLink, Tag, Heart, TrendingUp, Megaphone, Newspaper } from 'lucide-react'
import { IntelligenceItem } from '@/types'

interface TimelineViewProps {
  items: IntelligenceItem[]
  onSelectKrankenkasse?: (krankenkasse: string) => void
}

export function TimelineView({ items, onSelectKrankenkasse }: TimelineViewProps) {
  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getImportanceLabel = (importance: string) => {
    switch (importance) {
      case 'high':
        return '⚠️ Hoch'
      case 'medium':
        return '📋 Mittel'
      case 'low':
        return '📌 Niedrig'
      default:
        return importance
    }
  }

  const getKategorieColor = (kategorie?: string) => {
    switch (kategorie) {
      case 'new_benefit':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300'
      case 'rate_change':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'campaign':
        return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'press':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }

  const getKategorieIcon = (kategorie?: string) => {
    switch (kategorie) {
      case 'new_benefit':
        return <Heart size={14} className="inline mr-1" />
      case 'rate_change':
        return <TrendingUp size={14} className="inline mr-1" />
      case 'campaign':
        return <Megaphone size={14} className="inline mr-1" />
      case 'press':
        return <Newspaper size={14} className="inline mr-1" />
      default:
        return null
    }
  }

  const getKategorieLabel = (kategorie?: string) => {
    switch (kategorie) {
      case 'new_benefit':
        return 'Neue Leistung'
      case 'rate_change':
        return 'Tarifänderung'
      case 'campaign':
        return 'Kampagne'
      case 'press':
        return 'Pressemitteilung'
      default:
        return kategorie
    }
  }

  const groupedByDate = items.reduce(
    (groups, item) => {
      const date = new Date(item.date).toLocaleDateString('de-DE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(item)
      return groups
    },
    {} as Record<string, IntelligenceItem[]>
  )

  const sortedDates = Object.keys(groupedByDate).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  )

  return (
    <div className="space-y-8">
      {sortedDates.map((date) => (
        <div key={date} className="relative">
          {/* Date Header */}
          <div className="flex items-center mb-6">
            <div className="flex items-center gap-2 text-ikk-blue font-bold text-lg">
              <Calendar size={20} />
              {date}
            </div>
            <div className="flex-1 ml-4 h-px bg-gray-300"></div>
          </div>

          {/* Timeline Items */}
          <div className="space-y-8 ml-4 sm:ml-8">
            {groupedByDate[date].map((item, index) => (
              <div
                key={item.id}
                className="animate-slide-in"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="relative flex gap-4">
                  {/* Timeline dot */}
                  <div className="relative flex flex-col items-center mt-1">
                    <div className="w-4 h-4 bg-ikk-blue rounded-full border-4 border-white shadow-md"></div>
                    {index < groupedByDate[date].length - 1 && (
                      <div className="w-0.5 h-24 bg-gradient-to-b from-ikk-blue to-transparent mt-2"></div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 p-5 sm:p-8 hover:shadow-md transition-smooth">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 break-words">
                          {item.title}
                        </h3>
                        <button
                          onClick={() => onSelectKrankenkasse?.(item.krankenkasse)}
                          className="text-sm text-ikk-blue hover:text-blue-900 hover:underline font-medium mt-1 transition-smooth cursor-pointer"
                        >
                          {item.krankenkasse}
                        </button>
                      </div>
                      <span className={`flex-shrink-0 px-3 py-1 rounded-full text-sm font-medium border whitespace-nowrap ${getImportanceColor(item.importance)}`}>
                        {getImportanceLabel(item.importance)}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Kategorie Badge */}
                    {item.kategorie && (
                      <div className="mb-4">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getKategorieColor(item.kategorie)}`}>
                          {getKategorieIcon(item.kategorie)}
                          {getKategorieLabel(item.kategorie)}
                        </span>
                      </div>
                    )}

                    {/* Categories */}
                    {item.categories.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.categories.map((category) => (
                          <span
                            key={category}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium"
                          >
                            <Tag size={12} />
                            {category}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Tags */}
                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-block px-2 py-1 bg-ikk-light text-ikk-blue text-xs rounded border border-blue-200"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer with Source Link */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-xs text-gray-500">
                        ID: {item.id}
                      </span>
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-ikk-blue hover:text-blue-900 font-medium text-sm transition-smooth"
                      >
                        Quelle anschauen
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
