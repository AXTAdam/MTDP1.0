<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { displayText, downloadArticles, loadDigitalData, type Article } from '../digitalTool'

const props = defineProps<{ pmids: string[] }>()
const articles = ref<Article[]>([])
const loading = ref(true)
const failed = ref(false)
async function load() {
  loading.value = true
  failed.value = false
  try { articles.value = await loadDigitalData<Article[]>('merged_data') }
  catch { failed.value = true }
  finally { loading.value = false }
}
onMounted(load)
const fields = computed(() => Object.keys(articles.value[0] ?? {}))
const matched = computed(() => {
  const selected = new Set(props.pmids)
  return articles.value.filter(row => selected.has(row.PMID))
})
const details = computed(() => matched.value.flatMap(row => fields.value.map(field => ({ field, value: displayText(String(row[field] ?? '')) }))))
const columns = [{ title: 'Field', key: 'field' }, { title: 'Value', key: 'value' }]
</script>

<template>
  <h2>Matched PMIDs</h2>
  <div v-if="failed" role="alert">Unable to load data. <n-button text @click="load">Retry</n-button></div>
  <p v-else-if="loading">Loading…</p>
  <template v-else>
    <ul v-if="matched.length" class="pmids">
      <li v-for="row in matched" :key="row.PMID"><a :href="'https://pubmed.ncbi.nlm.nih.gov/' + row.PMID + '/'" target="_blank" rel="noopener">{{ row.PMID }}</a></li>
    </ul>
    <p v-else>No matched PMIDs found.</p>
    <n-space>
      <n-button @click="downloadArticles(articles, fields, 'raw_data.csv')">Export CSV (raw data)</n-button>
      <n-button @click="downloadArticles(matched, fields, 'filtered_data.csv')">Export CSV (filtered data)</n-button>
    </n-space>
    <n-data-table :key="matched.map(row => row.PMID).join(',')" :columns="columns" :data="details" :max-height="1000" :pagination="{ pageSize: fields.length || 1 }" />
  </template>
</template>

<style scoped>
.pmids { display: flex; flex-wrap: wrap; gap: 10px; padding: 0; list-style: none; }
.n-space { margin: 18px 0; }
</style>
