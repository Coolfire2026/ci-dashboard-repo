# API Documentation

## Übersicht

Die CI Dashboard API ermöglicht es, Wettbewerbsinformationen zu verwalten und abzurufen.

## Base URL

```
Development: http://localhost:3000/api
Production: https://dashboard.ikksüdwest.de/api
```

## Authentication

Zukünftige Versionen werden API Key Authentication unterstützen:

```
Authorization: Bearer YOUR_API_KEY
```

## Endpoints

### Intelligence Items

#### GET /api/intelligence

Alle Einträge abrufen.

**Query Parameter:**

```
?krankenkasse=IKK%20Südwest
?category=Tarife
?importance=high
?search=digitalisierung
?sortBy=date|importance
?limit=20
?offset=0
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "ci-001",
      "title": "TK führt neue digitale Services ein",
      "description": "...",
      "date": "2025-03-04",
      "krankenkasse": "TK",
      "categories": ["Technologie", "Marketing"],
      "importance": "high",
      "tags": ["telemedizin", "ki"],
      "sourceUrl": "https://example.com",
      "source": "TK Pressemitteilung"
    }
  ],
  "total": 42,
  "limit": 20,
  "offset": 0
}
```

**Status Codes:**
- `200` - Erfolg
- `400` - Ungültige Parameter
- `500` - Server Fehler

---

#### GET /api/intelligence/:id

Einzelnen Eintrag abrufen.

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "ci-001",
    "title": "TK führt neue digitale Services ein",
    "description": "Die Techniker Krankenkasse hat eine neue Smartphone-App mit integrierter Telemedizin und KI-gestützter Gesundheitsberatung vorgestellt.",
    "date": "2025-03-04",
    "krankenkasse": "TK",
    "categories": ["Technologie", "Marketing"],
    "importance": "high",
    "tags": ["telemedizin", "ki", "smartphone-app"],
    "sourceUrl": "https://example.com/tk-neue-services",
    "source": "TK Pressemitteilung",
    "author": "John Doe",
    "createdAt": "2025-03-04T10:00:00Z",
    "updatedAt": "2025-03-04T10:00:00Z"
  }
}
```

**Status Codes:**
- `200` - Erfolg
- `404` - Nicht gefunden
- `500` - Server Fehler

---

#### POST /api/intelligence

Neuen Eintrag erstellen.

**Request Body:**

```json
{
  "title": "Neuer Competitive Intelligence Eintrag",
  "description": "Detaillierte Beschreibung des Eintrags",
  "date": "2025-03-04",
  "krankenkasse": "IKK Südwest",
  "categories": ["Tarife", "Marketing"],
  "importance": "high",
  "tags": ["tag1", "tag2"],
  "sourceUrl": "https://source.example.com",
  "source": "Quelle Name"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "ci-123",
    "title": "Neuer Competitive Intelligence Eintrag",
    "description": "Detaillierte Beschreibung des Eintrags",
    "date": "2025-03-04",
    "krankenkasse": "IKK Südwest",
    "categories": ["Tarife", "Marketing"],
    "importance": "high",
    "tags": ["tag1", "tag2"],
    "sourceUrl": "https://source.example.com",
    "source": "Quelle Name",
    "createdAt": "2025-03-04T12:00:00Z",
    "updatedAt": "2025-03-04T12:00:00Z"
  }
}
```

**Status Codes:**
- `201` - Erstellt
- `400` - Validierungsfehler
- `401` - Nicht authentifiziert
- `500` - Server Fehler

---

#### PUT /api/intelligence/:id

Eintrag aktualisieren.

**Request Body:**

```json
{
  "title": "Aktualisierter Titel",
  "description": "Aktualisierte Beschreibung",
  "importance": "medium",
  "categories": ["Leistungen"]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "ci-123",
    "title": "Aktualisierter Titel",
    "description": "Aktualisierte Beschreibung",
    "importance": "medium",
    "categories": ["Leistungen"],
    "updatedAt": "2025-03-04T14:00:00Z"
  }
}
```

**Status Codes:**
- `200` - Aktualisiert
- `400` - Validierungsfehler
- `401` - Nicht authentifiziert
- `404` - Nicht gefunden
- `500` - Server Fehler

---

#### DELETE /api/intelligence/:id

Eintrag löschen.

**Response:**

```json
{
  "success": true,
  "message": "Intelligence item deleted successfully"
}
```

**Status Codes:**
- `204` - Gelöscht
- `401` - Nicht authentifiziert
- `404` - Nicht gefunden
- `500` - Server Fehler

### Analytics

#### GET /api/analytics/summary

Zusammenfassung der Intelligence Daten.

**Response:**

```json
{
  "success": true,
  "data": {
    "totalItems": 42,
    "highPriorityItems": 12,
    "mediumPriorityItems": 18,
    "lowPriorityItems": 12,
    "krankenkassenCount": 6,
    "categoriesCount": 7,
    "lastUpdated": "2025-03-04T15:30:00Z",
    "itemsByKrankenkasse": {
      "IKK Südwest": 8,
      "TK": 9,
      "AOK": 7,
      "DAK": 6,
      "Barmer": 6,
      "Techniker": 6
    },
    "itemsByCategory": {
      "Tarife": 8,
      "Leistungen": 10,
      "Marketing": 9,
      "Technologie": 7,
      "Regulatorik": 5,
      "Strategische Partnerschaften": 3
    }
  }
}
```

**Status Codes:**
- `200` - Erfolg
- `500` - Server Fehler

---

#### GET /api/analytics/trends

Trends und Statistiken.

**Query Parameter:**

```
?period=week|month|quarter|year
?metric=importance|category|krankenkasse
```

**Response:**

```json
{
  "success": true,
  "data": {
    "period": "month",
    "metric": "importance",
    "data": [
      {
        "date": "2025-02-01",
        "high": 2,
        "medium": 5,
        "low": 3
      },
      {
        "date": "2025-03-01",
        "high": 4,
        "medium": 6,
        "low": 2
      }
    ]
  }
}
```

**Status Codes:**
- `200` - Erfolg
- `400` - Ungültige Parameter
- `500` - Server Fehler

### Search

#### GET /api/search

Volltextsuche über alle Felder.

**Query Parameter:**

```
?q=telemedizin
?krankenkasse=TK
?category=Technologie
?limit=10
```

**Response:**

```json
{
  "success": true,
  "query": "telemedizin",
  "results": [
    {
      "id": "ci-001",
      "title": "TK führt neue digitale Services ein",
      "relevance": 0.95,
      "snippet": "...telemedizin und KI-gestützter Gesundheitsberatung..."
    }
  ],
  "total": 3
}
```

**Status Codes:**
- `200` - Erfolg
- `400` - Ungültige Abfrage
- `500` - Server Fehler

## Error Handling

### Fehlerformat

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request body",
    "details": [
      {
        "field": "title",
        "message": "Title is required"
      }
    ]
  }
}
```

### HTTP Status Codes

- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Unprocessable Entity
- `429` - Too Many Requests
- `500` - Internal Server Error
- `503` - Service Unavailable

## Rate Limiting

Zukünftig implementiert:

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1614556800
```

## CORS

Die API akzeptiert Anfragen von:

```
http://localhost:3000
https://dashboard.ikksüdwest.de
```

Zusätzliche Origins können in der Konfiguration hinzugefügt werden.

## Webhooks (Zukünftig)

```
POST /webhooks/subscribe

{
  "url": "https://your-server.com/webhooks/intelligence",
  "events": ["item.created", "item.updated", "item.deleted"]
}
```

## SDK (Client)

Nutzen Sie die Frontend im `/src` Ordner als Referenz für API Integration.

### Beispiel: Daten abrufen

```typescript
const response = await fetch('/api/intelligence?limit=20');
const { data, total } = await response.json();
```

## Änderungslog

### v1.0.0 (2025-03-04)

- Initial Release
- Intelligence CRUD Operations
- Search und Filter Endpoints
- Analytics Endpoints

### v1.1.0 (Geplant)

- Authentication (API Keys)
- Rate Limiting
- Webhooks
- Advanced Analytics
- Bulk Operations

## Support

Für Fragen zur API:
- Email: api-support@ikksüdwest.de
- GitHub Issues: [github.com/yourrepo/issues](https://github.com/yourrepo/issues)
- Dokumentation: Diese Datei
