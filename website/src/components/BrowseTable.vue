<script setup lang="ts">
import { computed, h, onMounted, ref } from 'vue'
import { NTag, type DataTableColumns, type DataTableFilterState } from 'naive-ui'
import type { BrowseTable } from '../browse'
import { displayText, fieldLabels } from '../digitalTool'

type Cell = string | number | string[] | null
type Row = { pmid: string } & Record<string, Cell>
const props = defineProps<{ table: BrowseTable }>()
const rows = ref<Row[]>([])
const filters = ref<DataTableFilterState>({})
const loading = ref(true)
const failed = ref(false)

async function load() {
  loading.value = true
  failed.value = false
  try {
    const response = await fetch(import.meta.env.BASE_URL + 'data/' + props.table.file, { cache: 'no-cache' })
    if (!response.ok) throw new Error(String(response.status))
    rows.value = await response.json()
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

onMounted(load)

function values(cell: Cell | undefined): string[] {
  if (Array.isArray(cell)) return cell
  return cell == null ? [] : [String(cell)]
}

function filterValues(row: Row, key: string) {
  const labels = values(row[key]).flatMap(value => fieldLabels(value))
  if (key === 'combinedwith') return labels.includes('1') ? ['1'] : labels
  return labels
}

const columns = computed<DataTableColumns<Row>>(() => props.table.fields.map(field => {
  const options = field.filterable
    ? [...new Set(rows.value.flatMap(row => filterValues(row, field.key)))].sort()
    : undefined
  return {
    key: field.key,
    title: field.title,
    width: field.width,
    filterOptions: options?.map(value => ({ label: value, value })),
    filter: options ? (value, row) => filterValues(row, field.key).includes(String(value)) : undefined,
    render(row) {
      const cell = row[field.key]
      if (!Array.isArray(cell)) return displayText(String(cell ?? ''))
      return cell.map(displayText).filter(Boolean).map(text => h(NTag,
        { size: 'small', type: 'info', bordered: false, class: 'browse-tag' }, () => text))
    },
  }
}))

function matchesFilters(row: Row) {
  return Object.entries(filters.value).every(([key, selection]) => {
    if (selection == null) return true
    const selected = Array.isArray(selection) ? selection : [selection]
    return !selected.length || selected.some(value => filterValues(row, key).includes(String(value)))
  })
}

function exportCsv(filtered: boolean) {
  const data = filtered ? rows.value.filter(matchesFilters) : rows.value
  const fields = props.table.fields
  const lines = [
    fields.map(field => field.title),
    ...data.map(row => fields.map(field => values(row[field.key]).join('; '))),
  ]
  const content = lines.map(line => line.map(value => '"' + value.replace(/"/g, '""') + '"').join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob(['\uFEFF', content], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = props.table.exportName + (filtered ? '_filtered_data.csv' : '_raw_data.csv')
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<template>
  <n-space>
    <n-button :disabled="loading || failed" @click="exportCsv(false)">Export CSV (raw data)</n-button>
    <n-button :disabled="loading || failed" @click="exportCsv(true)">Export CSV (filtered data)</n-button>
  </n-space>
  <div v-if="failed" role="alert">
    Unable to load data. <n-button text @click="load">Retry</n-button>
  </div>
  <n-data-table
    v-else
    :columns="columns"
    :data="rows"
    :row-key="(row: Row) => row.pmid"
    :loading="loading"
    :scroll-x="table.fields.reduce((sum, field) => sum + field.width, 0)"
    :max-height="1000"
    :pagination="{ pageSize: 15, pageSlot: 7 }"
    @update:filters="filters = $event"
  />
</template>

<style scoped>
.n-data-table { margin-top: 20px; }
:deep(.browse-tag) { height: auto; max-width: 100%; margin: 2px 5px 2px 0; white-space: normal; }
:deep(.browse-tag .n-tag__content) { overflow-wrap: anywhere; }
</style>
