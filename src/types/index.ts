export interface IntelligenceItem {
  id: string
  title: string
  description: string
  date: string
  krankenkasse: string
  categories: string[]
  importance: 'high' | 'medium' | 'low'
  tags: string[]
  sourceUrl: string
  author?: string
  source?: string
}

export interface FilterState {
  searchQuery: string
  krankenkasse: string[]
  categories: string[]
  importance: string[]
}

export interface TimelineGroup {
  date: string
  items: IntelligenceItem[]
}
