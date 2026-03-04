# Development Guide

## Entwicklungsumgebung Setup

### Schritt 1: Repository klonen

```bash
git clone https://github.com/yourusername/ci-dashboard.git
cd ci-dashboard
```

### Schritt 2: Dependencies installieren

```bash
npm install
```

### Schritt 3: Environment Variablen konfigurieren

```bash
cp .env.example .env.local
# Bearbeiten Sie .env.local nach Bedarf
```

### Schritt 4: Dev-Server starten

```bash
npm run dev
```

Server läuft unter http://localhost:3000

## Projektstruktur

```
src/
├── app/              # Next.js App Router
├── components/       # React Komponenten
├── types/           # TypeScript Types
├── data/            # Daten und Mock-Daten
└── styles/          # CSS und Tailwind
```

## Komponenten hinzufügen

### 1. Neue Komponente erstellen

```bash
# src/components/MyComponent.tsx
'use client'

import { ReactNode } from 'react'

interface MyComponentProps {
  children?: ReactNode
  className?: string
}

export function MyComponent({ children, className }: MyComponentProps) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}
```

### 2. In Dashboard importieren

```typescript
import { MyComponent } from '@/components/MyComponent'

export function Dashboard() {
  return <MyComponent>Content</MyComponent>
}
```

## Styles mit Tailwind

### Utility Classes verwenden

```tsx
<div className="p-4 rounded-lg bg-white shadow-sm border border-gray-200">
  Content
</div>
```

### Custom Styles erweitern

In `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      'custom-blue': '#003f7f',
    },
  },
}
```

## API Integration

### Beispiel: Daten vom Backend laden

```typescript
import { useEffect, useState } from 'react'

export function Dashboard() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/intelligence')
        if (!response.ok) throw new Error('API Error')
        const json = await response.json()
        setData(json)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <div>Lädt...</div>
  if (error) return <div>Fehler: {error.message}</div>

  return <div>{/* Render data */}</div>
}
```

## PWA Entwicklung

### Service Worker testen

1. In Chrome DevTools > Application > Service Workers
2. Offline Checkbox aktivieren zum Testen
3. Network Tab überwachen

### PWA installieren

1. App in Chrome öffnen
2. Drei-Punkte-Menü > "Zum Homescreen hinzufügen"
3. App wird als echte App installiert

## Testing

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Build Test

```bash
npm run build
npm start
```

## Performance Optimierung

### Image Optimization

```tsx
import Image from 'next/image'

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
/>
```

### Code Splitting

Automatisch durch Next.js. Nutzen Sie `dynamic()` für große Komponenten:

```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(
  () => import('@/components/HeavyComponent'),
  { loading: () => <div>Lädt...</div> }
)
```

## Debugging

### Browser DevTools

1. F12 öffnen
2. Console Tab für Fehler
3. Network Tab für API Calls
4. Elements Tab für DOM Inspektion

### Next.js Debug Mode

```bash
NODE_OPTIONS='--inspect-brk' npm run dev
```

Dann Chrome://inspect öffnen

## Git Workflow

### Branching

```bash
# Neuen Feature Branch erstellen
git checkout -b feature/new-feature

# Änderungen committen
git add .
git commit -m "feat: Add new feature"

# Push und Pull Request
git push origin feature/new-feature
```

### Commit Messages

Nutzen Sie konventionelle Commit Messages:

- `feat:` - Neue Features
- `fix:` - Bug Fixes
- `docs:` - Dokumentation
- `style:` - Code Style
- `refactor:` - Code Refactoring
- `perf:` - Performance Verbesserungen
- `test:` - Tests

Beispiel: `feat: Add timeline animation`

## Häufige Probleme

### Port 3000 bereits in Verwendung

```bash
# Anderen Port verwenden
npm run dev -- -p 3001
```

### Module nicht gefunden

```bash
# node_modules aktualisieren
rm -rf node_modules package-lock.json
npm install
```

### Build Fehler

```bash
# Cache löschen
rm -rf .next
npm run build
```

## Weiterführende Ressourcen

- [Next.js Dokumentation](https://nextjs.org/docs)
- [React Dokumentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Web.dev PWA Guide](https://web.dev/progressive-web-apps)

## Support

Für Fragen und Hilfe:
- GitHub Issues
- Dokumentation im `/docs` Ordner
- Email: support@ikksüdwest.de
