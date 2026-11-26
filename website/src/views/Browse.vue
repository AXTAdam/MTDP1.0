<script setup lang="ts">
import { tables } from '../browse'
import BrowseTable from '../components/BrowseTable.vue'
import DataReference from '../components/Data_Reference.vue'
</script>

<template>
  <main class="browse">
    <h1>Browse</h1>
    <n-tabs type="bar" animated justify-content="end" tab-style="color: #92baff; font-weight: bold;">
      <template #prefix><h4>Data Platform</h4></template>
      <n-tab-pane v-for="table in tables" :key="table.file" :name="table.tab" :tab="table.tab">
        <n-card><BrowseTable :table="table" /></n-card>
      </n-tab-pane>
      <n-tab-pane name="Reference" tab="Reference">
        <n-card class="references"><DataReference /></n-card>
      </n-tab-pane>
    </n-tabs>
  </main>
</template>

<style scoped>
.browse { width: 90%; max-width: 1440px; margin: 0 auto; padding: 100px 0 32px; }
h1 { color: #171c24; font-size: 3.4em; letter-spacing: -0.03em; }
h4 { margin-right: 20px; color: #929eb7; white-space: nowrap; }
.references :deep(.n-data-table-wrapper) { overflow-x: auto; }
.references :deep(.n-data-table-table) { min-width: 760px; }
@media (max-width: 700px) {
  .browse { width: 100%; padding-top: 48px; }
}
</style>
