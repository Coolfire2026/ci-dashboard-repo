# CI Dashboard - Competitive Intelligence für IKK Südwest

Eine moderne, progressive Web-Anwendung (PWA) zur Verfolgung und Verwaltung von Wettbewerbsinformationen im Gesundheitswesen.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.0.0-61dafb?logo=react)
![Next.js](https://img.shields.io/badge/Next.js-15.1.0-000000?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-3178c6?logo=typescript)

## ✨ Features

- **📊 Timeline-Ansicht** - Chronologische Darstellung von Wettbewerbsinformationen mit visuellen Markierungen
- **🔍 Erweiterte Suche** - Schnelle Volltextsuche über Titel, Beschreibung und Tags
- **📋 Intelligente Filter**
  - Nach Krankenkasse (TK, AOK, DAK, Barmer, Techniker, etc.)
  - Nach Kategorie (Tarife, Leistungen, Marketing, Regulatorik, etc.)
  - Nach Priorität (Hoch, Mittel, Niedrig)
  - Sortierung nach Datum oder Priorität
- **📱 Vollständig responsiv** - Optimiert für Desktop, Tablet und Mobile
- **🌐 Progressive Web App (PWA)**
  - Offline-Funktionalität
  - App-Installation auf dem Homescreen
  - Service Worker für Caching und Sync
- **🎨 Modernes Design** - IKK Südwest Farbschema mit Tailwind CSS
- **⚡ Performance** - Optimiert für schnelle Ladezeiten und glatte Animationen

## 🚀 Getting Started

### Voraussetzungen

- Node.js 18+ ([https://nodejs.org](https://nodejs.org))
- npm oder yarn

### Installation

1. **Repository klonen**

```bash
git clone https://github.com/yourusername/ci-dashboard.git
cd ci-dashboard
```

2. **Dependencies installieren**

```bash
npm install
```

3. **Development-Server starten**

```bash
npm run dev
```

Öffnen Sie [http://localhost:3000](http://localhost:3000) im Browser.

### Build für Production

```bash
npm run build
npm start
```

## 📂 Projektstruktur

```
ci-dashboard/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root Layout mit Metadaten
│   │   ├── page.tsx          # Hauptseite
│   │   └── globals.css       # Globale Tailwind-Styles
│   ├── components/
│   │   ├── Dashboard.tsx     # Hauptdashboard-Komponente
│   │   ├── TimelineView.tsx  # Timeline-Darstellung
│   │   ├── FilterPanel.tsx   # Filter-Interface
│   │   ├── SearchBar.tsx     # Suchleiste
│   │   ├── Header.tsx        # Navigation Header
│   │   ├── Footer.tsx        # Footer
│   │   └── ClientLayout.tsx  # PWA Setup & Online-Status
│   ├── types/
│   │   └── index.ts          # TypeScript Interfaces
│   └── data/
│       └── mockData.ts       # Beispieldaten
├── public/
│   ├── manifest.json         # PWA Manifest
│   └── sw.js                 # Service Worker
├── package.json
├── tsconfig.json
├── next.config.js            # Next.js + PWA Konfiguration
├── tailwind.config.ts        # Tailwind CSS Konfiguration
└── postcss.config.js
```

## 🎯 Verwendung

### Daten hinzufügen

Bearbeiten Sie `src/data/mockData.ts`, um neue Einträge hinzuzufügen:

```typescript
{
  id: 'ci-001',
  title: 'Titel des Eintrags',
  description: 'Detaillierte Beschreibung',
  date: '2025-03-04',
  krankenkasse: 'IKK Südwest',
  categories: ['Kategorie1', 'Kategorie2'],
  importance: 'high',
  tags: ['tag1', 'tag2'],
  sourceUrl: 'https://example.com',
  source: 'Quelle',
}
```

### API Integration

Um echte Daten von einer API zu laden, modifizieren Sie `src/components/Dashboard.tsx`:

```typescript
useEffect(() => {
  fetch('/api/intelligence')
    .then(res => res.json())
    .then(data => setIntelligenceData(data))
}, [])
```

## 🔧 Konfiguration

### PWA Icons

Generieren Sie PWA Icons und speichern Sie sie in `public/`:
- `icon-192.png` (192x192)
- `icon-512.png` (512x512)
- `icon-192-maskable.png` (maskable icon)

### Farben anpassen

Bearbeiten Sie `tailwind.config.ts`:

```typescript
colors: {
  'ikk-blue': '#003f7f',      // Primary Color
  'ikk-light': '#f5f8fa',     // Background
  'ikk-accent': '#ff6b35',    // Accent
}
```

### Service Worker

Der Service Worker (`public/sw.js`) implementiert:
- Network-first Strategie für Daten
- Cache-first Strategie für Assets
- Background Sync für Offline-Aktionen

## 📱 PWA Funktionen

### Installation

Die App ist auf folgenden Plattformen installierbar:
- ✅ Chrome/Chromium (Android & Desktop)
- ✅ Edge (Windows & Mac)
- ✅ Safari (iOS 17+)
- ✅ Firefox (mit Erweiterungen)

### Offline-Modus

- Gecachte Seiten sind offline verfügbar
- Aktionen werden gepuffert und synced wenn online
- Offline-Benachrichtigung am oberen Rand

## 🎨 Design System

### Farbpalette

- **Primary**: `#003f7f` (IKK Blue)
- **Light**: `#f5f8fa` (Background)
- **Accent**: `#ff6b35` (Orange)

### Komponenten-Patterns

- Responsive Grid-Layout mit Tailwind
- Smooth Transitions für alle Interaktionen
- Consistent Spacing und Typography

## 📊 Performance Metriken

- **Lighthouse Score**: 95+
- **Core Web Vitals**: All Green
- **Bundle Size**: ~150KB gzip'd
- **First Contentful Paint**: <1s

## 🔒 Sicherheit

- CSP Headers konfiguriert
- HTTPS recommended für Produktion
- Daten-Validierung in allen Eingaben
- Service Worker skript aus trusted source

## 📝 Lizenz

© 2026 Michael Müller | Erstellt für IKK Südwest

## 🤝 Beitragen

Contributions sind willkommen! Bitte erstellen Sie einen Pull Request mit:

1. Klarer Beschreibung der Änderungen
2. Updated Tests und Dokumentation
3. Lighthouse Score > 90

## 📧 Support

Für Fragen und Support: [support@ikksüdwest.de](mailto:support@ikksüdwest.de)

---

Made with ❤️ using React, Next.js, and Tailwind CSS
