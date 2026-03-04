# Contributing Guide

Danke, dass Sie zum CI Dashboard beitragen möchten! 🎉

## Code of Conduct

Bitte befolgen Sie unsere [Code of Conduct](CODE_OF_CONDUCT.md) bei allen Interaktionen.

## Wie kann ich beitragen?

### 🐛 Fehler melden

Fehler werden als GitHub Issues getrackt. Wenn Sie einen Fehler gefunden haben:

1. **Überprüfen Sie den Issue Tracker** - Möglicherweise wurde es bereits gemeldet
2. **Erstellen Sie einen aussagekräftigen Titel** - Beschreiben Sie das Problem klar
3. **Bieten Sie spezifische Beispiele** - Links, Snippets, etc.
4. **Beschreiben Sie das aktuelle Verhalten** - Zeigen Sie, wie sich das System verhält
5. **Erklären Sie das erwartete Verhalten** - Was sollte stattdessen passieren?
6. **Screenshots/Logs hinzufügen** - Diese helfen enorm

**Issue Template:** Nutzen Sie `.github/ISSUE_TEMPLATE/bug_report.md`

### 💡 Feature-Ideen vorschlagen

Feature-Vorschläge sind gerne gesehen! Nutzen Sie:

1. Der Titel sollte klar sein und das Feature beschreiben
2. Beschreiben Sie die aktuelle Situation und das Problem
3. Erklären Sie die gewünschte Lösung
4. Erwähnen Sie alternative Ansätze
5. Screenshots können hilfreich sein

**Issue Template:** Nutzen Sie `.github/ISSUE_TEMPLATE/feature_request.md`

### 📝 Code beitragen

Wir freuen uns über Pull Requests!

#### Vorbereitung

1. **Fork das Repository**

```bash
git clone https://github.com/yourname/ci-dashboard.git
cd ci-dashboard
```

2. **Branch erstellen**

```bash
git checkout -b feature/amazing-feature
```

3. **Dependencies installieren**

```bash
npm install
```

#### Entwicklung

1. **Code schreiben** - Folgen Sie den Style-Richtlinien
2. **Tests schreiben** - Tests für neue Features sind erforderlich
3. **Linting durchführen**

```bash
npm run lint
```

4. **Type Check durchführen**

```bash
npm run type-check
```

5. **Build testen**

```bash
npm run build
```

#### Committing

Nutzen Sie konventionelle Commit-Nachrichten:

```
feat: Add new feature
fix: Fix specific issue
docs: Update documentation
style: Update code style
refactor: Refactor code
perf: Improve performance
test: Add tests
ci: Update CI/CD
chore: Update dependencies
```

Beispiele:

```bash
git commit -m "feat: Add timeline animations"
git commit -m "fix: Resolve filter panel bug"
git commit -m "docs: Update API documentation"
```

#### Submitting Changes

1. **Push zu Ihrem Fork**

```bash
git push origin feature/amazing-feature
```

2. **Pull Request erstellen**

Nutzen Sie `.github/PULL_REQUEST_TEMPLATE.md`:

- Klare Beschreibung der Änderungen
- Link zu verwandten Issues (`Fixes #123`)
- Beschreibung der Testmethode
- Screenshots für UI-Änderungen
- Checkliste vollständig ausfüllen

3. **Warten auf Review** - Wir werden Ihr PR so schnell wie möglich überprüfen

## Style-Richtlinien

### TypeScript

```typescript
// ✅ Gut
interface UserProps {
  name: string
  email: string
}

function User({ name, email }: UserProps) {
  return <div>{name}</div>
}

// ❌ Schlecht
function User(props: any) {
  return <div>{props.name}</div>
}
```

### Komponenten

```typescript
// ✅ Gut
'use client'

import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick: () => void
  disabled?: boolean
}

export function Button({ children, onClick, disabled }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

// ❌ Schlecht
export const Button = (props) => {
  return <button {...props} />
}
```

### CSS/Tailwind

```tsx
// ✅ Gut
<div className="rounded-lg bg-white shadow-sm border border-gray-200 p-4">
  Content
</div>

// ❌ Schlecht
<div style={{ borderRadius: '8px', background: 'white', padding: '16px' }}>
  Content
</div>
```

### Files

- Verwenden Sie `PascalCase` für Komponenten: `MyComponent.tsx`
- Verwenden Sie `camelCase` für Utils: `myFunction.ts`
- Verwenden Sie `kebab-case` für Verzeichnisse: `my-components/`

## Größere Änderungen

Für größere Änderungen oder neue Features:

1. **Erstellen Sie ein Diskussions-Issue** - Besprechen Sie den Ansatz zuerst
2. **Entwickler-Meeting** - Optional für größere Projekte
3. **Implementierung** - Folgen Sie den Guidelines
4. **Review-Prozess** - Seien Sie offen für Feedback

## Review-Prozess

1. **Automatisierte Checks** - GitHub Actions durchläuft Linting, Tests, Build
2. **Code Review** - Mindestens 1 Reviewer muss genehmigen
3. **Lighthouse Check** - Performance Score muss > 90 sein
4. **Merge** - Nach Genehmigung wird der Code gemerged

## Dokumentation

Wenn Sie Code hinzufügen, aktualisieren Sie auch:

- **README.md** - Wenn neuen Funktionen oder Setup-Änderungen
- **docs/** - Technische Dokumentation
- **CHANGELOG.md** - Ihre Änderungen
- **Code Comments** - Komplexe Logik erklären
- **Commit Messages** - Aussagekräftig und klar

## Lizenz

Durch das Beitragen stimmen Sie zu, dass Ihre Beiträge unter der gleichen MIT-Lizenz wie das Projekt lizenziert werden.

## Fragen?

- **GitHub Discussions** - Für Fragen
- **GitHub Issues** - Für Bugs und Features
- **Email** - development@ikksüdwest.de

---

Danke für Ihren Beitrag! ❤️
