export interface JournalEntry {
  id?: number
  userId: string
  ambience: string
  text: string
  createdAt?: string
}

export interface AnalysisResult {
  emotion: string
  keywords: string[]
  summary: string
}