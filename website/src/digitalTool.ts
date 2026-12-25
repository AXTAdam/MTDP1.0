export type Article = Record<string, string | number | null> & { PMID: string }
export type Index = Record<string, string[]>
export type Indexes = Record<string, Index>
export const indexNames = [
  'country', 'disease', 'conventional_therapy', 'duration', 'frequency', 'intensity',
  'intervention_type', 'provider', 'setting', 'strategy', 'tech_type', 'theme', 'timing', 'total_duration',
]

const reported = (value: string) => !!value && !/^(?:N\/R|N\/A|NA|NAN)(?: \(.+\))?$/i.test(value)

function groups(value: unknown) {
  const parts = String(value ?? '').split(/(?<=\))\.\s+/)
  if (parts.length === 1) return [{ label: '', text: parts[0]! }]
  return parts.map(text => {
    const match = /^(.+) \(([^()]+)\)$/.exec(text)
    return match ? { label: match[2]!, text: match[1]! } : { label: '', text }
  })
}

const terms = (text: string, instrument: boolean) =>
  text.split(instrument ? /[;,](?![^()]*\))/ : /;/).map(item => item.trim()).filter(Boolean)

export function fieldLabels(value: unknown, instrument = false) {
  return [...new Set(groups(value).flatMap(group => terms(group.text, instrument)).filter(reported))]
}

export function displayText(value: string) {
  if (!/\b(?:N\/R|N\/A|NA|NAN)\b/i.test(value)) return value
  return groups(value).flatMap(({ label, text }) => {
    const part = text.split(/;\s*/).filter(item => reported(item.trim())).join('; ')
    return part ? [label ? part + ' (' + label + ')' : part] : []
  }).join('. ')
}

export async function loadDigitalData<T>(name: string): Promise<T> {
  const response = await fetch(import.meta.env.BASE_URL + 'data/dt/' + name + '.json', { cache: 'no-cache' })
  if (!response.ok) throw new Error('Unable to load ' + name)
  return response.json()
}

export async function loadIndexes() {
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
      for (const value of fieldLabels(row[field], key === 'instrument')) {
        (index[value] ??= []).push(row.PMID)
      }
    }
    indexes[key] = index
  }
  return { indexes, articles }
}

const armFields: Record<string, string> = {
  conventional_therapy: 'Combination Therapy Type', duration: 'Duration', frequency: 'Frequency',
  total_duration: 'Study Period', timing: 'Intervention _Node', provider: 'Provider/Platform',
  tech_type: 'Technique Type', instrument: 'Instrument',
}
const doseFields = new Set(['duration', 'frequency', 'total_duration'])

function sameGroup(row: Article, selected: [string, string[]][]) {
  const fields = selected.filter(([key]) => armFields[key]).map(([key, values]) => ({
    key, values, parts: groups(row[armFields[key]!]),
  }))
  const arms = new Set(fields.flatMap(field => field.parts.map(part => part.label)).filter(Boolean))
  if (!arms.size) arms.add('')
  return [...arms].some(arm => {
    const doses: { labels: string[]; values: string[] }[] = []
    for (const { key, values, parts } of fields) {
      const part = parts.find(item => !item.label || item.label === arm)
      if (!part) return false
      const labels = terms(part.text, key === 'instrument')
      if (!labels.some(label => values.includes(label))) return false
      if (doseFields.has(key) && labels.length > 1) doses.push({ labels, values })
    }
    if (doses.length < 2) return true
    const citations = doses.map(({ labels, values }) => new Set(labels
      .filter(label => values.includes(label))
      .flatMap(label => label.match(/\(([^()]*\b(?:19|20)\d{2})\)$/)?.[1]?.split(/,\s*/) ?? [])))
    if (citations.every(set => set.size)) {
      return [...citations[0]!].some(source => citations.every(set => set.has(source)))
    }
    if (new Set(doses.map(dose => dose.labels.length)).size > 1) return false
    return doses[0]!.labels.some((_, i) =>
      doses.every(({ labels, values }) => values.includes(labels[i] ?? '')))
  })
}

export function matchArticles(indexes: Indexes, articles: Article[], filters: Record<string, string[]>): string[] {
  const selected = Object.entries(filters).filter(([, values]) => values?.length)
  if (!selected.length) return []
  const groups = selected.map(([key, values]) => new Set(values.flatMap(value => indexes[key]?.[value] ?? [])))
  const [first, ...rest] = groups
  return articles.filter(row => first!.has(row.PMID) && rest.every(group => group.has(row.PMID))
    && sameGroup(row, selected)).map(row => row.PMID)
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
