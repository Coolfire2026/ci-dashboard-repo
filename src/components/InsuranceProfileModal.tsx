'use client'

import { X } from 'lucide-react'
import { mockIntelligenceData } from '@/data/mockData'

interface InsuranceProfileModalProps {
  krankenkasse: string | null
  onClose: () => void
}

const BEITRAGSSAETZE: Record<string, string> = {
  'AOK Saarland': '15.5%',
  'TK': '14.8%',
  'DAK': '15.9%',
  'Barmer': '15.7%',
  'HEK': '15.2%',
  'IKK Südwest': '15.3%',
  'AOK': '15.5%',
}

export function InsuranceProfileModal({ krankenkasse, onClose }: InsuranceProfileModalProps) {
  if (!krankenkasse) return null

  // Filter last 3 moves für diese Krankenkasse
  const moves = mockIntelligenceData
    .filter(item => item.krankenkasse === krankenkasse)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  const beitragssatz = BEITRAGSSAETZE[krankenkasse] || 'N/A'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 rounded-lg shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto border border-slate-700">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-slate-900 to-slate-800 p-6 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{krankenkasse}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
            aria-label="Close"
          >
            <X size={28} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Beitragssatz */}
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <p className="text-gray-300 text-sm mb-2">Aktueller Beitragssatz</p>
            <p className="text-3xl font-bold text-blue-400">{beitragssatz}</p>
          </div>

          {/* Aktuelle Moves */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Aktuelle Moves</h3>
            {moves.length > 0 ? (
              <div className="space-y-3">
                {moves.map((move, idx) => (
                  <div key={idx} className="bg-slate-800 rounded p-4 border border-slate-700 hover:border-blue-500 transition cursor-pointer">
                    <p className="text-white font-medium">{move.title}</p>
                    <p className="text-gray-400 text-sm mt-1">{move.date}</p>
                    {move.sourceUrl && (
                      <a
                        href={move.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 text-sm mt-2 inline-block"
                      >
                        Link →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400">Keine Moves gefunden</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
