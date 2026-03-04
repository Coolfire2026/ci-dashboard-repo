'use client'

import { Github, Heart } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-100 mt-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-white mb-4">CI Dashboard</h3>
            <p className="text-gray-400 text-sm mb-4">
              Eine moderne Web-Anwendung zur Verfolgung von Wettbewerbsinformationen für IKK Südwest.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              Made with <Heart size={16} className="text-red-500" />
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">Ressourcen</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  Dokumentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  Änderungslog
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@ikksüdwest.de" className="text-gray-400 hover:text-white transition-smooth">
                  Kontakt
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  Status
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  Nutzungsbedingungen
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-smooth">
                  Impressum
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Michael Müller | Erstellt für IKK Südwest
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-smooth text-sm"
          >
            <Github size={18} />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
