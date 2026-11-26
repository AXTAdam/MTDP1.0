export type Article = Record<string, string | number | null> & { PMID: string }
export type Index = Record<string, string[]>
export type Indexes = Record<string, Index>
export const indexNames = [
  'country', 'disease', 'conventional_therapy', 'duration', 'frequency', 'intensity',
  'intervention_type', 'provider', 'setting', 'strategy', 'tech_type', 'theme', 'timing', 'total_duration',
]

export async function loadDigitalData<T>(name: string): Promise<T> {
  const response = await fetch(import.meta.env.BASE_URL + 'data/dt/' + name + '.json')
  if (!response.ok) throw new Error('Unable to load ' + name)
  return response.json()
}

export async function loadIndexes(): Promise<Indexes> {
  const [pairs, articles] = await Promise.all([
    Promise.all(indexNames.map(async key => [key, await loadDigitalData<Index>(key)] as const)),
    loadDigitalData<Article[]>('merged_data'),
  ])
  const indexes: Indexes = Object.fromEntries(pairs)
  const extra = {
    primary: 'Disease_primary category', stage: 'Stage / Garde of Diseases',
    genre: 'Genre_Selection_Sort', instrument: 'Instrument',
  }
  for (const [key, field] of Object.entries(extra)) {
    const index: Index = Object.create(null)
    for (const row of articles) {
      const labels = String(row[field] ?? '').split(';').map(value => value.trim())
      for (const value of new Set(labels)) {
        if (value && value !== 'N/R' && value !== 'N/A') (index[value] ??= []).push(row.PMID)
      }
    }
    indexes[key] = index
  }
  return indexes
}

export function matchArticles(indexes: Indexes, filters: Record<string, string[]>): string[] {
  const selected = Object.entries(filters).filter(([, values]) => values?.length)
  if (!selected.length) return []
  const groups = selected.map(([key, values]) => new Set(values.flatMap(value => indexes[key]?.[value] ?? [])))
  const [first, ...rest] = groups
  return [...first!].filter(pmid => rest.every(group => group.has(pmid)))
}

export function downloadArticles(rows: Article[], columns: string[], filename: string) {
  const lines = [columns, ...rows.map(row => columns.map(key => String(row[key] ?? '')))]
  const csv = lines.map(line => line.map(value => '"' + value.replace(/"/g, '""') + '"').join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
