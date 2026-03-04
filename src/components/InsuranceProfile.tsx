'use client'

import { X } from 'lucide-react'
import { IntelligenceItem } from '@/types'

interface InsuranceProfileProps {
  isOpen: boolean
  krankenkasse: string | null
  items: IntelligenceItem[]
  onClose: () => void
}

// Hardcoded contribution rates
const CONTRIBUTION_RATES: Record<string, number> = {
  'AOK': 15.5,
  'TK': 14.8,
  'DAK': 15.9,
  'Barmer': 15.7,
  'HEK': 15.2,
}

export function InsuranceProfile({ isOpen, krankenkasse, items, onClose }: InsuranceProfileProps) {
  if (!isOpen || !krankenkasse) return null

  // Filter items for this insurance company, limit to max 3
  const filteredItems = items
    .filter((item) => item.krankenkasse === krankenkasse)
    .slice(0, 3)
  const contributionRate = CONTRIBUTION_RATES[krankenkasse] || 'N/A'

  return (
    <>
      {/* Overlay - transparent bg */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal - Dark themed with IKK Blue accents */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-slate-900 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto animate-slide-in border border-slate-700"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header with IKK Blue accent */}
          <div className="sticky top-0 bg-gradient-to-r from-ikk-blue to-blue-600 text-white p-6 sm:p-8 flex items-start justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-2xl sm:text-4xl font-bold text-white break-words">
                {krankenkasse}
              </h2>
              <p className="text-blue-100 mt-2 text-sm sm:text-base">Krankenversicherung</p>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 text-white hover:bg-white hover:bg-opacity-10 rounded-full p-2 transition-smooth"
              aria-label="Close Modal"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Contribution Rate Card */}
            <div className="bg-slate-800 border border-ikk-blue/30 rounded-lg p-6 hover:border-ikk-blue/60 transition-colors">
              <h3 className="text-xs sm:text-sm font-medium text-blue-200 mb-3 uppercase tracking-wide">
                Beitragssatz
              </h3>
              <div className="text-4xl sm:text-5xl font-bold text-ikk-blue mb-2">
                {contributionRate}%
              </div>
              <p className="text-xs sm:text-sm text-slate-400">
                Durchschnittlicher Satz (Arbeitgeber + Arbeitnehmer)
              </p>
            </div>

            {/* Recent Moves / Timeline */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="inline-block w-1 h-6 bg-ikk-blue rounded"></span>
                Aktuelle Moves
              </h3>
              {filteredItems.length > 0 ? (
                <div className="space-y-3">
                  {filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-slate-800 border border-slate-700 hover:border-ikk-blue/50 rounded-lg p-4 sm:p-5 transition-all hover:shadow-lg"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                        <h4 className="font-medium text-white text-sm sm:text-base flex-1 min-w-0">
                          {item.title}
                        </h4>
                        <span className="flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-full bg-ikk-blue/20 text-ikk-blue border border-ikk-blue/30 whitespace-nowrap">
                          {new Date(item.date).toLocaleDateString('de-DE', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300 mb-2">{item.description}</p>
                      {item.kategorie && (
                        <p className="text-xs text-slate-400">
                          <span className="text-ikk-blue">•</span> {item.kategorie.replace('_', ' ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-slate-800 rounded-lg border border-slate-700">
                  <p className="text-slate-400">Keine Einträge für {krankenkasse}</p>
                </div>
              )}
              {filteredItems.length > 0 && filteredItems.length === 3 && (
                <p className="text-xs text-slate-400 mt-4 text-center">
                  Zeige max. 3 neueste Einträge
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
