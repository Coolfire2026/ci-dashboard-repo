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
  kategorie?: 'new_benefit' | 'rate_change' | 'campaign' | 'press'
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
