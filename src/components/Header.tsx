'use client'

import { Menu } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-ikk-blue text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              CI Dashboard
            </h1>
            <p className="text-blue-100 text-sm mt-1">
              Competitive Intelligence für IKK Südwest
            </p>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 hover:bg-blue-900 rounded-lg transition-smooth"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="mt-4 pt-4 border-t border-blue-400 space-y-2">
            <a
              href="#"
              className="block px-3 py-2 rounded hover:bg-blue-900 transition-smooth text-sm"
            >
              Dashboard
            </a>
            <a
              href="#"
              className="block px-3 py-2 rounded hover:bg-blue-900 transition-smooth text-sm"
            >
              Einstellungen
            </a>
            <a
              href="#"
              className="block px-3 py-2 rounded hover:bg-blue-900 transition-smooth text-sm"
            >
              Hilfe
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
