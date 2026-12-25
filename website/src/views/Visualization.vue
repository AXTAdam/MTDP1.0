<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { EChartsType } from 'echarts/core'
import type { PieSeriesOption, SankeySeriesOption, TreeSeriesOption } from 'echarts/charts'
import echarts, { type EChartsOption } from '../../echarts'

type Group = 'disease' | 'intervention' | 'combination'
interface Category { name: string; value: number }
interface Distribution { publications: number; assignments: number; categories: Category[] }
interface FlowNode { group: Group; label: string; publications: number }
interface Flow {
  publications: number
  nodes: FlowNode[]
  links: { source: string; target: string; value: number }[]
}
interface ChartData {
  distributions: Record<Group, Distribution>
  flows: Record<'diseaseIntervention' | 'diseaseCombination' | 'interventionCombination', Flow>
}
interface Keyword { name: string; children?: Keyword[] }

const palette = [
  '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4',
  '#ea7ccc', '#467c96', '#bd8056', '#677bba', '#cba647', '#5bad94', '#ad709e',
]
const titles: Record<Group, string> = {
  disease: 'Disease Categories', intervention: 'Music Intervention Types', combination: 'Combination Therapy Types',
}
const legend = {
  type: 'scroll' as const, orient: 'vertical' as const, right: 10, top: 20, bottom: 20,
  textStyle: { fontSize: 12, color: '#333' }, itemWidth: 14, itemHeight: 14, itemGap: 10,
}
const tooltip = {
  trigger: 'item' as const, renderMode: 'richText' as const, backgroundColor: 'rgba(50, 50, 50, 0.8)',
  borderColor: '#ccc', borderWidth: 1, textStyle: { color: '#fff' },
}
const percent = (count: number, total: number) => total ? (100 * count / total).toFixed(1) + '%' : '0%'
const categoryId = (group: Group, name: string) => group + '/' + name

function ring(group: Group, data: Distribution, colors: Map<string, string>): EChartsOption {
  const single = group === 'disease'
  const base = single ? data.publications + ' reporting publications'
    : data.publications + ' reporting publications · ' + data.assignments + ' category assignments'
  const series: PieSeriesOption = {
    type: 'pie', name: titles[group], radius: ['40%', '70%'], center: ['50%', '50%'], avoidLabelOverlap: false,
    itemStyle: {
      borderRadius: 10, borderColor: '#f9f9f9', borderWidth: 2,
      shadowColor: 'rgba(0, 0, 0, 0.15)', shadowBlur: 10, shadowOffsetY: 5,
    },
    label: { show: true, position: 'outside', color: '#333', fontSize: 12, fontWeight: 'normal', lineHeight: 16 },
    labelLine: { show: true, length: 20, length2: 15, smooth: 0.5, lineStyle: { color: '#aaa', width: 1 } },
    emphasis: {
      label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#000' },
      itemStyle: { shadowBlur: 20, shadowColor: 'rgba(0, 0, 0, 0.25)' },
    },
    data: data.categories.map(({ name, value }) => {
      const share = percent(value, data.assignments)
      const ofPublications = percent(value, data.publications)
      const lines = [name, value + ' of ' + data.publications + ' reporting publications (' + ofPublications + ')']
      if (!single) lines.push(share + ' of ' + data.assignments + ' category assignments')
      return {
        name, value, itemStyle: { color: colors.get(categoryId(group, name)) },
        label: { formatter: () => name + '\n' + value + ' (' + share + ')' },
        tooltip: { formatter: () => lines.join('\n') },
      }
    }),
  }
  return { title: { text: titles[group], subtext: base }, backgroundColor: '#f9f9f9', tooltip, legend, series }
}

function sankey(title: string, flow: Flow, colors: Map<string, string>): EChartsOption {
  const labels = new Map(flow.nodes.map(node => [categoryId(node.group, node.label), node.label]))
  const series: SankeySeriesOption = {
    type: 'sankey', name: 'Publications', emphasis: { focus: 'adjacency' },
    lineStyle: { color: 'target' },
    label: { formatter: item => labels.get(item.name) ?? item.name },
    top: 64, bottom: 35, right: 225,
    levels: [{ depth: 1, label: { width: 190, overflow: 'break', lineHeight: 15 } }],
    data: flow.nodes.map(node => {
      const id = categoryId(node.group, node.label)
      return {
        name: id, itemStyle: { color: colors.get(id) },
        tooltip: { formatter: () => node.label + '\n' + node.publications + ' publications' },
      }
    }),
    links: flow.links.map(link => ({
      ...link,
      tooltip: { formatter: () => labels.get(link.source) + ' → ' + labels.get(link.target) + '\n' + link.value + ' publications' },
    })),
  }
  return {
    title: { text: title, subtext: flow.publications + ' publications with both fields reported' },
    backgroundColor: '#f9f9f9', tooltip, legend, series,
  }
}

function reportedKeywords(node: Keyword): Keyword[] {
  const children = node.children?.flatMap(reportedKeywords)
  if (['', 'N/R', 'N/A', 'NA', 'NAN'].includes(node.name.trim().toUpperCase())) return children ?? []
  return [{ ...node, children }]
}

const wrapper = ref<HTMLElement>()
const failed = ref(false)
const controller = new AbortController()
const charts: EChartsType[] = []

async function readData<T>(file: string): Promise<T> {
  const response = await fetch(import.meta.env.BASE_URL + 'data/' + file, { signal: controller.signal, cache: 'no-cache' })
  if (!response.ok) throw new Error(file)
  return response.json()
}

function draw(id: string, option: EChartsOption) {
  const el = wrapper.value?.querySelector<HTMLElement>('#' + id)
  if (!el) return
  const chart = echarts.init(el)
  charts.push(chart)
  chart.setOption(option)
}

async function load() {
  failed.value = false
  try {
    const [data, tree] = await Promise.all([
      readData<ChartData>('visualization.json'), readData<Keyword>('tree_data.json'),
    ])
    if (controller.signal.aborted) return
    const colors = new Map<string, string>()
    for (const group of Object.keys(titles) as Group[]) {
      const dist = data.distributions[group]
      dist.categories.forEach((category, i) => colors.set(categoryId(group, category.name), palette[i % palette.length]!))
      draw((group === 'combination' ? 'combined' : group) + '_pie', ring(group, dist, colors))
    }
    draw('di_sankey', sankey('Disease Categories and Music Intervention Types', data.flows.diseaseIntervention, colors))
    draw('dc_sankey', sankey('Disease Categories and Combination Therapy Types', data.flows.diseaseCombination, colors))
    draw('ic_sankey', sankey('Music Intervention Types and Combination Therapy Types', data.flows.interventionCombination, colors))
    const treeSeries: TreeSeriesOption = {
      type: 'tree', data: reportedKeywords(tree), top: '6%', bottom: '2%', layout: 'radial',
      symbol: 'emptyCircle', symbolSize: 7, initialTreeDepth: 3, animationDurationUpdate: 750,
      emphasis: { focus: 'descendant' },
    }
    draw('t_tree', { title: { text: 'Music Therapy Keyword Taxonomy' }, tooltip: { trigger: 'item', triggerOn: 'mousemove' }, series: treeSeries })
  } catch {
    if (!controller.signal.aborted) {
      charts.splice(0).forEach(chart => chart.dispose())
      failed.value = true
    }
  }
}

onMounted(load)
onBeforeUnmount(() => {
  controller.abort()
  charts.forEach(chart => chart.dispose())
})
</script>

<template>
  <n-space vertical size="large">
    <n-layout>
      <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative; width: 1800px; margin: 0 auto;">
        <div ref="wrapper" style="width: 100%;">
          <p v-if="failed" role="alert">Unable to load visualization data. <n-button text @click="load">Retry</n-button></p>
          <div id="disease_pie" class="ring" role="img" aria-label="Disease Categories"></div>
          <div id="intervention_pie" class="ring" role="img" aria-label="Music Intervention Types"></div>
          <div id="combined_pie" class="ring" role="img" aria-label="Combination Therapy Types"></div>
          <div id="di_sankey" class="flow" role="img" aria-label="Disease Categories and Music Intervention Types"></div>
          <div id="dc_sankey" class="flow" role="img" aria-label="Disease Categories and Combination Therapy Types"></div>
          <div id="ic_sankey" class="flow" role="img" aria-label="Music Intervention Types and Combination Therapy Types"></div>
          <div id="t_tree" class="tree" role="img" aria-label="Music Therapy Keyword Taxonomy"></div>
        </div>
      </n-layout-content>
    </n-layout>
  </n-space>
</template>

<style scoped>
.ring, .flow, .tree { width: 1800px; margin-top: 50px; }
.ring { height: 800px; }
.flow { height: 1000px; }
.tree { height: 1200px; }
</style>
